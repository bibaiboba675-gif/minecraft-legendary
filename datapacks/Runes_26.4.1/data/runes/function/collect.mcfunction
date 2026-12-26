tag @s add rn_collector
execute as @e[type=minecraft:item,distance=..0.9,nbt={Age:0s}] unless data entity @s Thrower unless data entity @s Owner run function runes:pull
execute as @e[type=minecraft:item,distance=..0.9,nbt={Age:1s}] unless data entity @s Thrower unless data entity @s Owner run function runes:pull
tag @s remove rn_collector
