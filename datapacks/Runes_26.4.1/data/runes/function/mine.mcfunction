execute if block ~ ~ ~ #runes:unbreakable run return 0
execute if block ~ ~ ~ #minecraft:air run return 0
execute if block ~ ~ ~ minecraft:water run return 0
execute if block ~ ~ ~ minecraft:lava run return 0
execute store success score #be rn_tmp run data get block ~ ~ ~
execute if score #be rn_tmp matches 1 run return run setblock ~ ~ ~ minecraft:air destroy
loot spawn ~ ~ ~ mine ~ ~ ~ mainhand
setblock ~ ~ ~ minecraft:air
execute if items entity @s weapon.mainhand *[minecraft:enchantments~[{enchantments:"runes:autosmelt"}]] run function runes:smelt_near
execute if items entity @s weapon.mainhand *[minecraft:enchantments~[{enchantments:"magnet_tools:magnet"}]] run function runes:collect
