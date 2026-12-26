scoreboard players add @s rn_time 1
execute if score @s rn_time matches 601.. run return run kill @s
execute unless block ~ ~ ~ minecraft:air unless block ~ ~ ~ minecraft:water unless block ~ ~ ~ minecraft:lava unless block ~ ~ ~ minecraft:cave_air run return 0
scoreboard players operation #current rn_id = @s rn_id
tag @s add rn_focus
execute as @a[gamemode=survival,distance=..7] if score @s rn_id = #current rn_id run function runes:break
kill @s
