scoreboard players add #night_timer rn_tmp 1
execute if score #night_timer rn_tmp matches 40.. run scoreboard players set #night_timer rn_tmp 0
execute as @a unless score @s rn_id matches 1.. run function runes:id
execute as @a[scores={rn_dead=1..}] at @s run function runes:death
execute as @e[type=minecraft:player,tag=rn_wait] at @s run function runes:restore
execute as @e[type=minecraft:marker,tag=rn_hit] at @s run function runes:check
