from pathlib import Path
import os, subprocess, sys, tempfile, zipfile

root = Path(__file__).resolve().parent
for part, name in [('updater','legendary_update'), ('rules','legendary_rules_fabric_26_4_1')]:
    src = root/'src'/part
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run([os.environ.get('JAVAC','javac'), '-encoding','UTF-8','-proc:none',
                        '--release','25','-cp',sys.argv[1],'-d',tmp,*src.rglob('*.java')],check=True)
        with zipfile.ZipFile(root/'mods'/(name+'.jar'),'w',zipfile.ZIP_DEFLATED) as z:
            for folder, pattern in [(src,'*.json'),(Path(tmp),'*.class')]:
                for f in folder.rglob(pattern):
                    z.write(f,f.relative_to(folder))
