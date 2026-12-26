tag @e[type=minecraft:marker,tag=rn_focus,distance=..0.1] add rn_done
execute if items entity @s weapon.mainhand *[minecraft:enchantments~[{enchantments:"runes:autosmelt"}]] run function runes:smelt_near
execute if items entity @s weapon.mainhand *[minecraft:enchantments~[{enchantments:"magnet_tools:magnet"}]] run function runes:collect
execute if entity @e[type=minecraft:marker,tag=rn_focus,tag=rn_rock,distance=..0.1] if items entity @s weapon.mainhand *[minecraft:enchantments~[{enchantments:"runes:drill"}]] run function runes:plane
execute if entity @e[type=minecraft:marker,tag=rn_focus,tag=rn_log,distance=..0.1] if items entity @s weapon.mainhand *[minecraft:enchantments~[{enchantments:"runes:lumberjack"}]] run function runes:tree_start
