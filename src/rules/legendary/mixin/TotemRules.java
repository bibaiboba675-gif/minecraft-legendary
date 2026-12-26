package legendary.mixin;

import legendary.Rules;
import net.minecraft.ChatFormatting;
import net.minecraft.core.component.DataComponents;
import net.minecraft.network.chat.Component;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;
import net.minecraft.world.item.component.CustomData;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Redirect;

@Mixin(value=net.minecraft.world.entity.LivingEntity.class,remap=false)
public abstract class TotemRules {
    @Redirect(method="checkTotemDeathProtection",at=@At(value="INVOKE",target="Lnet/minecraft/world/item/ItemStack;shrink(I)V"),remap=false)
    private void legendary$consumeTotem(ItemStack stack,int amount) {
        if (stack.is(Items.TOTEM_OF_UNDYING) && Rules.marker(stack,"legendary")) {
            CustomData data=stack.get(DataComponents.CUSTOM_DATA);
            int remaining=data.copyTag().getIntOr("legendary_totem_uses",2);
            if (remaining>1) {
                CustomData.update(DataComponents.CUSTOM_DATA,stack,tag -> tag.putInt("legendary_totem_uses",remaining-1));
                stack.set(DataComponents.ITEM_NAME,Component.literal("Легендарный тотем (осталось 1)").withStyle(ChatFormatting.GOLD));
                return;
            }
        }
        stack.shrink(amount);
    }
}
