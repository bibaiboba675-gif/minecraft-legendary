package legendary.mixin;

import legendary.Rules;
import net.minecraft.world.inventory.AnvilMenu;
import net.minecraft.world.item.ItemStack;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(value=AnvilMenu.class, remap=false)
public abstract class AnvilRules {
    @Inject(method="createResult",at=@At("TAIL"),remap=false)
    private void legendary$limitEnchantments(CallbackInfo ci) {
        AnvilMenu menu=(AnvilMenu)(Object)this;
        ItemStack before=menu.getSlot(0).getItem();
        ItemStack result=menu.getSlot(2).getItem();
        if (result.isEmpty() || !result.isDamageableItem() || Rules.marker(before,"legendary")) return;
        if (Rules.customCount(result)>Math.max(1,Rules.customCount(before))) {
            menu.getSlot(2).set(ItemStack.EMPTY);
        }
    }
}
