"""Run from the dedicated server directory. Requires Python 3.10+ and Git."""
import argparse, io, json, os, shutil, subprocess, sys, time, uuid, zipfile
from pathlib import Path

REPO = "https://github.com/bibaiboba675-gif/minecraft-legendary.git"
STATE = Path(".legendary")
CACHE = STATE/"cache.git"
ACTIVE = STATE/"active"
JOURNAL = STATE/"installing"
PACKS = ("fast_leaf_decay_26_4_1", "legendary_smithing_26_4_1", "rare_block_drops_26_4_1",
         "Runes_26.4.1", "test_dimension_26_4_1", "warden_soul_and_dragon_egg_fixed_26_4_1")
MODS = ("legendary_rules_fabric_26_4_1.jar", "legendary_update.jar")

def git(*args):
    return subprocess.run(["git", "--git-dir", CACHE, *args], check=True,
        stdout=subprocess.PIPE, timeout=90, env={**os.environ,"GIT_TERMINAL_PROMPT":"0"}).stdout

def current():
    return ACTIVE.read_text().strip() if ACTIVE.exists() else ""

def prepare():
    if not CACHE.exists():
        git("init","--bare","--quiet")
    git("fetch","--quiet","--no-tags","--depth=1",args.repo,"refs/heads/main")
    sha = git("rev-parse","--verify","FETCH_HEAD^{commit}").decode().strip()
    if sha == current() or (STATE/"blocked"/sha).exists():
        return None
    stage = STATE/"staging"/uuid.uuid4().hex
    stage.mkdir(parents=True)
    data = git("archive","--format=zip",sha,"datapacks","mods")
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        for name in PACKS:
            prefix = "datapacks/"+name+"/"
            with zipfile.ZipFile(stage/(name+".zip"),"w",zipfile.ZIP_DEFLATED) as out:
                for file in archive.namelist():
                    if not file.startswith(prefix) or file.endswith("/"):
                        continue
                    rel = file[len(prefix):]
                    if "\\" in rel or ":" in rel or ".." in rel.split("/") or rel.startswith("/"):
                        raise ValueError(file)
                    content = archive.read(file)
                    if rel.endswith((".json",".mcmeta")):
                        json.loads(content)
                    out.writestr(rel,content)
                if "pack.mcmeta" not in out.namelist():
                    raise ValueError(name)
        for name in MODS:
            jar = stage/name
            jar.write_bytes(archive.read("mods/"+name))
            with zipfile.ZipFile(jar) as z:
                if z.testzip() or json.loads(z.read("fabric.mod.json"))["id"] != name.split("_fabric")[0].removesuffix(".jar"):
                    raise ValueError(name)
    return sha, stage

def write(file, value):
    tmp = file.with_suffix(".tmp")
    tmp.write_text(value)
    tmp.replace(file)

def copy(src,dest):
    dest.parent.mkdir(parents=True,exist_ok=True)
    tmp = dest.with_name("."+dest.name+".new")
    shutil.copyfile(src,tmp)
    tmp.replace(dest)

def restore(backup):
    meta = json.loads((backup/"info.json").read_text())
    for name,dest in targets.items():
        if (backup/name).exists():
            copy(backup/name,dest)
        elif name in meta["absent"]:
            dest.unlink(missing_ok=True)
        else:
            raise RuntimeError("Missing backup: "+name)
    write(ACTIVE,meta["previous"])
    (STATE/"blocked"/meta["new"]).touch()
    JOURNAL.unlink(missing_ok=True)
    print("Restored",meta["previous"],flush=True)

def install(update):
    sha, stage = update
    backup = STATE/"backups"/sha
    backup.mkdir(parents=True,exist_ok=False)
    absent = []
    for name,dest in targets.items():
        if dest.exists():
            shutil.copyfile(dest,backup/name)
        else:
            absent.append(name)
    write(backup/"info.json",json.dumps(dict(previous=current(),new=sha,absent=absent)))
    write(JOURNAL,sha)
    try:
        for name,dest in targets.items():
            copy(stage/name,dest)
        write(ACTIVE,sha)
        print("Installed",sha,flush=True)
    except BaseException:
        restore(backup)
        raise
    finally:
        shutil.rmtree(stage,ignore_errors=True)

def check():
    try:
        return prepare()
    except Exception as e:
        print("Update unavailable:",e,flush=True)
        if not current():
            raise

def run():
    session = STATE/uuid.uuid4().hex
    session.mkdir()
    proc = subprocess.Popen([args.java,*args.jvm,"-Dlegendary.session="+session.name,
                             "-jar",args.jar,"nogui"])
    pending = None
    poll = time.monotonic()+120
    while proc.poll() is None:
        try:
            if (session/"ready").exists():
                JOURNAL.unlink(missing_ok=True)
                if args.auto and not pending and time.monotonic() >= poll:
                    pending = check()
                    if pending and proc.poll() is None:
                        (session/"pending").touch()
                        print("Restart scheduled:",pending[0],flush=True)
                    poll = time.monotonic()+120
            time.sleep(1)
        except KeyboardInterrupt:
            proc.wait()
            break
    if JOURNAL.exists():
        restore(STATE/"backups"/JOURNAL.read_text())
        sys.exit("Startup not confirmed. Files restored. Check logs/latest.log.")
    if pending and (session/"restart").exists() and proc.returncode == 0:
        shutil.rmtree(session)
        return pending
    shutil.rmtree(session)
    sys.exit(proc.returncode)

def main():
    global args, targets
    parser = argparse.ArgumentParser()
    parser.add_argument("--jar",default="fabric-server-launch.jar")
    parser.add_argument("--java",default="java")
    parser.add_argument("--jvm",action="append",default=[])
    parser.add_argument("--world",default="world")
    parser.add_argument("--repo",default=REPO)
    parser.add_argument("--auto",action="store_true")
    parser.add_argument("--rollback",action="store_true")
    args = parser.parse_args()
    targets = {n+".zip":Path(args.world)/"datapacks"/(n+".zip") for n in PACKS}
    targets.update({n:Path("mods")/n for n in MODS})
    if not Path(args.jar).is_file():
        sys.exit("Run from the server directory and specify --jar")
    (STATE/"blocked").mkdir(parents=True,exist_ok=True)
    lock = (STATE/"launcher.lock").open("a+b")
    try:
        if os.name == "nt":
            import msvcrt
            lock.seek(0)
            msvcrt.locking(lock.fileno(),msvcrt.LK_NBLCK,1)
        else:
            import fcntl
            fcntl.flock(lock,fcntl.LOCK_EX | fcntl.LOCK_NB)
    except OSError:
        sys.exit("Launcher is already running")
    if JOURNAL.exists():
        restore(STATE/"backups"/JOURNAL.read_text())
        return
    if args.rollback:
        if not current():
            sys.exit("No version to restore")
        write(JOURNAL,current())
        restore(STATE/"backups"/current())
        return
    update = check()
    if not update and not current():
        sys.exit("No usable version available")
    while True:
        if update:
            install(update)
        update = run()

if __name__ == "__main__":
    main()

