execute as @e[type=minecraft:item,distance=..0.9,tag=!rn_smelted,nbt={Age:0s}] unless data entity @s Thrower unless data entity @s Owner run function runes:smelt_item
execute as @e[type=minecraft:item,distance=..0.9,tag=!rn_smelted,nbt={Age:1s}] unless data entity @s Thrower unless data entity @s Owner run function runes:smelt_item
