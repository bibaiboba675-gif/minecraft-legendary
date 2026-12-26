scoreboard players add #timer ql_clock 1
execute if score #timer ql_clock matches 4.. as @a at @s run function quick_leaves:scan
execute if score #timer ql_clock matches 4.. run scoreboard players set #timer ql_clock 0
