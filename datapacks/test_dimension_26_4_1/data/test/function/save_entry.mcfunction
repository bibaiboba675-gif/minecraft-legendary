execute store result storage test:tmp entry.id int 1 run scoreboard players get @s td_id
execute store result storage test:tmp entry.x int 1 run data get entity @s Pos[0]
execute store result storage test:tmp entry.y int 1 run data get entity @s Pos[1]
execute store result storage test:tmp entry.z int 1 run data get entity @s Pos[2]
function test:save_macro with storage test:tmp entry
