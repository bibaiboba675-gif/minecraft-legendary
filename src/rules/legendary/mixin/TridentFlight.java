package legendary.mixin;

import java.util.function.Consumer;
import com.mojang.math.Transformation;
import legendary.Rules;
import net.minecraft.core.component.DataComponents;
import net.minecraft.network.protocol.Packet;
import net.minecraft.network.protocol.game.ClientGamePacketListener;
import net.minecraft.network.protocol.game.ClientboundAddEntityPacket;
import net.minecraft.network.protocol.game.ClientboundEntityPositionSyncPacket;
import net.minecraft.network.protocol.game.ClientboundSetEntityDataPacket;
import net.minecraft.server.level.ServerEntity;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.entity.Display;
import net.minecraft.world.entity.Entity;
import net.minecraft.world.entity.EntityTypes;
import net.minecraft.world.entity.InterpolationTracker;
import net.minecraft.world.entity.PositionPath;
import net.minecraft.world.entity.projectile.arrow.ThrownTrident;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;
import net.minecraft.world.item.component.CustomData;
import net.minecraft.world.phys.Vec3;
import org.joml.Quaternionf;
import org.joml.Vector3f;
import org.spongepowered.asm.mixin.Final;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.Shadow;
import org.spongepowered.asm.mixin.Unique;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(value=ServerEntity.class, remap=false)
public abstract class TridentFlight {
    @Shadow @Final private Entity entity;
    @Shadow @Final private ServerEntity.Synchronizer synchronizer;
    @Shadow @Final private InterpolationTracker interpolationTracker;
    @Unique private ClientboundSetEntityDataPacket legendary$appearance;
    @Unique private Vec3 legendary$lastPos;
    @Unique private float legendary$yaw, legendary$pitch;

    // Select the representation once for the lifetime of this tracker, including late viewers.
    @Inject(method="<init>", at=@At("RETURN"))
    private void legendary$init(CallbackInfo ci) {
        if (!(entity instanceof ThrownTrident trident)
                || !Rules.marker(trident.getWeaponItem(), "legendary")) return;
        // This detached display is only a typed metadata builder. Never spawn it in the world.
        Display.ItemDisplay display = new Display.ItemDisplay(EntityTypes.ITEM_DISPLAY, entity.level());
        ItemStack visual = new ItemStack(Items.TRIDENT);
        CustomData.update(DataComponents.CUSTOM_DATA, visual, tag -> tag.putBoolean("legendary",true));
        if (trident.isFoil()) visual.set(DataComponents.ENCHANTMENT_GLINT_OVERRIDE,true);
        display.getSlot(0).set(visual);
        FlightDisplay settings = (FlightDisplay)display;
        settings.legendary$interpolation(1);
        // ItemDisplay adds a half-turn about Y. Map the diagonal (+X,+Y) to forward (+Z),
        // with the point near the hit location and a slight roll so the tines are visible.
        Quaternionf orient = new Quaternionf().rotateZ(0.38f).rotateX(-(float)Math.PI/2)
                .rotateZ((float)Math.PI/4).rotateY((float)Math.PI);
        settings.legendary$transform(new Transformation(new Vector3f(0,0,-0.94f),
                orient, new Vector3f(1.72f), new Quaternionf()));
        legendary$appearance = new ClientboundSetEntityDataPacket(entity.getId(),
                display.getEntityData().getNonDefaultValues());
    }

    // Same id as the real trident: normal untracking, pickup and removal also remove its visual.
    @Inject(method="sendPairingData", at=@At("HEAD"), cancellable=true)
    private void legendary$spawn(ServerPlayer viewer, Consumer<Packet<ClientGamePacketListener>> send, CallbackInfo ci) {
        if (legendary$appearance == null) return;
        ci.cancel();
        if (entity.isRemoved()) return;
        send.accept(new ClientboundAddEntityPacket(entity.getId(), entity.getUUID(),
                entity.getX(),entity.getY(),entity.getZ(),-entity.getXRot(),-entity.getYRot(),
                EntityTypes.ITEM_DISPLAY,0,Vec3.ZERO,0));
        send.accept(legendary$appearance);
    }

    @Inject(method="sendChanges", at=@At("HEAD"), cancellable=true)
    private void legendary$move(CallbackInfo ci) {
        if (legendary$appearance == null) return;
        ci.cancel();
        // Arrow metadata has different field types from display metadata. Never mix them.
        entity.updateDataBeforeSync();
        entity.getEntityData().packDirty();
        interpolationTracker.clear();
        entity.needsSync = entity.syncPosition = entity.syncVelocity = false;
        Vec3 pos = entity.position();
        float yaw = -entity.getYRot(), pitch = -entity.getXRot();
        if (pos.equals(legendary$lastPos) && yaw == legendary$yaw && pitch == legendary$pitch) return;
        synchronizer.sendToTrackingPlayers(new ClientboundEntityPositionSyncPacket(
                entity.getId(),PositionPath.of(pos),yaw,pitch,yaw,entity.onGround()));
        legendary$lastPos = pos;
        legendary$yaw = yaw;
        legendary$pitch = pitch;
    }
}
