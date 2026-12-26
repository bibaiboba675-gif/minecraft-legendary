execute unless data storage test:world initialized if loaded 0 64 0 run function test:setup
execute store result score @s td_calc run data get entity @s Pos[0]
scoreboard players operation @s td_calc /= #cell td_calc
scoreboard players operation @s td_calc *= #cell td_calc
scoreboard players add @s td_calc 8
execute store result storage test:tmp cell.x int 1 run scoreboard players get @s td_calc
execute store result score @s td_calc run data get entity @s Pos[2]
scoreboard players operation @s td_calc /= #cell td_calc
scoreboard players operation @s td_calc *= #cell td_calc
scoreboard players add @s td_calc 8
execute store result storage test:tmp cell.z int 1 run scoreboard players get @s td_calc
function test:chest_check with storage test:tmp cell
