package legendary.mixin;

import com.mojang.math.Transformation;
import net.minecraft.world.entity.Display;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.gen.Invoker;

@Mixin(value=Display.class, remap=false)
public interface FlightDisplay {
    @Invoker("setTransformation")
    void legendary$transform(Transformation pose);

    @Invoker("setPosRotInterpolationDuration")
    void legendary$interpolation(int ticks);
}
