package legendary.mixin;

import legendary.Rules;
import net.minecraft.network.protocol.game.ClientboundContainerSetSlotPacket;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.inventory.AbstractContainerMenu;
import net.minecraft.world.inventory.CraftingContainer;
import net.minecraft.world.inventory.CraftingMenu;
import net.minecraft.world.inventory.ResultContainer;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;
import net.minecraft.world.item.crafting.CraftingRecipe;
import net.minecraft.world.item.crafting.RecipeHolder;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(value=CraftingMenu.class,remap=false)
public abstract class CraftingRules {
    @Inject(method="slotChangedCraftingGrid",at=@At("TAIL"),remap=false)
    private static void legendary$requireWardenSoul(AbstractContainerMenu menu, ServerLevel level, Player player,
            CraftingContainer grid, ResultContainer result, RecipeHolder<CraftingRecipe> recipe, CallbackInfo ci) {
        if (!Rules.marker(result.getItem(0),"legendary_template")) return;
        for (int i=0;i<grid.getContainerSize();i++) {
            ItemStack item=grid.getItem(i);
            if (item.is(Items.ECHO_SHARD) && Rules.marker(item,"warden_soul_shard")) return;
        }
        result.setItem(0,ItemStack.EMPTY);
        menu.setRemoteSlot(0,ItemStack.EMPTY);
        if (player instanceof ServerPlayer serverPlayer) {
            serverPlayer.connection.send(new ClientboundContainerSetSlotPacket(menu.containerId,menu.incrementStateId(),0,ItemStack.EMPTY));
        }
    }
}
