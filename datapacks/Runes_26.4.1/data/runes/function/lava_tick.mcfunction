execute if block ~-1 ~ ~-1 minecraft:air if block ~-1 ~-0.1 ~-1 minecraft:lava run setblock ~-1 ~-0.1 ~-1 minecraft:obsidian
execute if block ~-1 ~ ~0 minecraft:air if block ~-1 ~-0.1 ~0 minecraft:lava run setblock ~-1 ~-0.1 ~0 minecraft:obsidian
execute if block ~-1 ~ ~1 minecraft:air if block ~-1 ~-0.1 ~1 minecraft:lava run setblock ~-1 ~-0.1 ~1 minecraft:obsidian
execute if block ~0 ~ ~-1 minecraft:air if block ~0 ~-0.1 ~-1 minecraft:lava run setblock ~0 ~-0.1 ~-1 minecraft:obsidian
execute if block ~0 ~ ~0 minecraft:air if block ~0 ~-0.1 ~0 minecraft:lava run setblock ~0 ~-0.1 ~0 minecraft:obsidian
execute if block ~0 ~ ~1 minecraft:air if block ~0 ~-0.1 ~1 minecraft:lava run setblock ~0 ~-0.1 ~1 minecraft:obsidian
execute if block ~1 ~ ~-1 minecraft:air if block ~1 ~-0.1 ~-1 minecraft:lava run setblock ~1 ~-0.1 ~-1 minecraft:obsidian
execute if block ~1 ~ ~0 minecraft:air if block ~1 ~-0.1 ~0 minecraft:lava run setblock ~1 ~-0.1 ~0 minecraft:obsidian
execute if block ~1 ~ ~1 minecraft:air if block ~1 ~-0.1 ~1 minecraft:lava run setblock ~1 ~-0.1 ~1 minecraft:obsidian
execute if items entity @s armor.feet *[minecraft:enchantments~[{enchantments:"runes:lavawalker",levels:{min:2}}]] run function runes:lava_ring
