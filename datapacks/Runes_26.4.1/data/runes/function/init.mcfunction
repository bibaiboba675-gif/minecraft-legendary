tag @s add rn_hit
scoreboard players operation @s rn_id = #current rn_id
scoreboard players set @s rn_time 0
execute unless block ~ ~ ~ #runes:unbreakable unless block ~ ~ ~ air unless block ~ ~ ~ cave_air unless block ~ ~ ~ water unless block ~ ~ ~ lava run tag @s add rn_rock
execute if block ~ ~ ~ #minecraft:logs run tag @s add rn_log
