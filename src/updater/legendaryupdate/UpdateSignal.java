package legendaryupdate;

import java.io.IOException;
import java.nio.file.*;
import java.util.function.BooleanSupplier;
import net.minecraft.network.chat.Component;
import net.minecraft.server.MinecraftServer;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.Unique;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(value=MinecraftServer.class, remap=false)
public abstract class UpdateSignal {
    @Unique private long legendary$next;
    @Unique private long legendary$deadline;
    @Unique private int legendary$last = Integer.MAX_VALUE;

    @Inject(method="tickServer", at=@At("TAIL"), remap=false)
    private void legendary$check(BooleanSupplier time, CallbackInfo ci) {
        long now = System.currentTimeMillis();
        if (now < legendary$next) return;
        legendary$next = now + 1000;
        String session = System.getProperty("legendary.session");
        if (session == null || !session.matches("[a-f0-9]{32}")) return;
        Path root = Path.of(".legendary", session);
        MinecraftServer server = (MinecraftServer)(Object)this;
        try {
            if (!Files.exists(root.resolve("ready"))) Files.createFile(root.resolve("ready"));
            if (!Files.exists(root.resolve("pending"))) return;
            if (legendary$deadline == 0) legendary$deadline = now + 300000;
            int seconds = (int)((legendary$deadline - now + 999) / 1000);
            if (seconds <= 0) {
                Files.move(root.resolve("pending"),root.resolve("restart"));
                server.halt(false);
                return;
            }
            for (int threshold : new int[]{300,60,30,10,5,4,3,2,1}) {
                if (seconds <= threshold && legendary$last > threshold) {
                    server.getPlayerList().broadcastSystemMessage(Component.literal(
                        "[Legendary] Обновление сборки. Перезапуск через " + seconds + " сек."),false);
                    legendary$last = seconds;
                    break;
                }
            }
        } catch (IOException e) {
            System.err.println("[Legendary] " + e);
            legendary$next = now + 30000;
        }
    }
}
