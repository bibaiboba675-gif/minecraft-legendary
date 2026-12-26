execute if score #tree rn_tmp matches 512.. run return 0
execute store success score #log_be rn_tmp run data get block ~ ~ ~
execute if score #log_be rn_tmp matches 1 run return 0
execute store success score #log_drop rn_tmp run loot spawn ~ ~ ~ mine ~ ~ ~ mainhand
execute unless score #log_drop rn_tmp matches 1 run return 0
setblock ~ ~ ~ minecraft:air
scoreboard players add #tree rn_tmp 1
execute if items entity @s weapon.mainhand *[minecraft:enchantments~[{enchantments:"runes:autosmelt"}]] run function runes:smelt_near
execute if items entity @s weapon.mainhand *[minecraft:enchantments~[{enchantments:"magnet_tools:magnet"}]] run function runes:collect
execute positioned ~-1 ~-1 ~-1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~-1 ~-1 ~0 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~-1 ~-1 ~1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~-1 ~0 ~-1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~-1 ~0 ~0 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~-1 ~0 ~1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~-1 ~1 ~-1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~-1 ~1 ~0 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~-1 ~1 ~1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~0 ~-1 ~-1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~0 ~-1 ~0 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~0 ~-1 ~1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~0 ~0 ~-1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~0 ~0 ~1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~0 ~1 ~-1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~0 ~1 ~0 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~0 ~1 ~1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~1 ~-1 ~-1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~1 ~-1 ~0 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~1 ~-1 ~1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~1 ~0 ~-1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~1 ~0 ~0 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~1 ~0 ~1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~1 ~1 ~-1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~1 ~1 ~0 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
execute positioned ~1 ~1 ~1 if block ~ ~ ~ #minecraft:logs run function runes:tree_visit
