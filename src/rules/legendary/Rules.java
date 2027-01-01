package legendary;

import java.util.Set;
import net.minecraft.core.component.DataComponents;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.component.CustomData;

public final class Rules {
    private static final Set<String> CUSTOM = Set.of("runes:drill", "magnet_tools:magnet",
        "enchanted_tools:indestructible", "runes:soul", "runes:night_vision",
        "runes:autosmelt", "runes:lumberjack", "runes:lavawalker", "runes:reach");
    public static boolean marker(ItemStack item, String name) {
        CustomData data = item.get(DataComponents.CUSTOM_DATA);
        return data != null && data.copyTag().getBooleanOr(name, false);
    }
    public static int customCount(ItemStack item) {
        return (int)item.getEnchantments().keySet().stream()
            .filter(holder -> holder.unwrapKey().map(key -> CUSTOM.contains(key.identifier().toString())).orElse(false))
            .count();
    }
}
