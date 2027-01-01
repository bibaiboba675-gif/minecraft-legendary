package legendary.mixin;

import legendary.Rules;
import net.minecraft.core.component.DataComponents;
import net.minecraft.nbt.CompoundTag;
import net.minecraft.world.inventory.SmithingMenu;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.component.CustomData;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(value=SmithingMenu.class,remap=false)
public abstract class SmithingRules {
    @Inject(method="createResult",at=@At("TAIL"),remap=false)
    private void legendary$checkTemplate(CallbackInfo ci) {
        SmithingMenu menu=(SmithingMenu)(Object)this;
        ItemStack result=menu.getSlot(3).getItem();
        if (!Rules.marker(result,"legendary")) return;
        if (!Rules.marker(menu.getSlot(0).getItem(),"legendary_template")) {
            menu.getSlot(3).set(ItemStack.EMPTY);
            return;
        }
        if (Rules.marker(menu.getSlot(1).getItem(),"legendary")) {
            menu.getSlot(3).set(ItemStack.EMPTY);
            return;
        }
        CustomData old=menu.getSlot(1).getItem().get(DataComponents.CUSTOM_DATA);
        CompoundTag tag=old==null ? new CompoundTag() : old.copyTag();
        tag.putBoolean("legendary",true);
        if (Rules.marker(result,"short_blade")) tag.putBoolean("short_blade",true);
        result.set(DataComponents.CUSTOM_DATA,CustomData.of(tag));
    }
}
