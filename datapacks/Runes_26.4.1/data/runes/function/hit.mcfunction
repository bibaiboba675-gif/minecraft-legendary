execute unless entity @s[gamemode=survival] run return 0
execute unless score @s rn_id matches 1.. run function runes:id
scoreboard players operation #current rn_id = @s rn_id
execute as @e[type=minecraft:marker,tag=rn_hit,distance=..12] if score @s rn_id = #current rn_id at @s unless block ~ ~ ~ air unless block ~ ~ ~ cave_air unless block ~ ~ ~ water unless block ~ ~ ~ lava run kill @s
execute align xyz positioned ~0.5 ~0.5 ~0.5 summon minecraft:marker run function runes:init
