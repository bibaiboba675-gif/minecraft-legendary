execute as @a unless score @s td_id matches 1.. run function test:id
scoreboard players remove @a[scores={td_cool=1..}] td_cool 1
execute as @a[scores={td_cool=0}] at @s run function test:detect
execute in test:test as @a at @s if dimension test:test run function test:explore
scoreboard players add #timer td_safe 1
execute if score #timer td_safe matches 20.. as @a at @s if dimension test:test run function test:clear_mobs
execute if score #timer td_safe matches 20.. run scoreboard players set #timer td_safe 0
scoreboard players add #biome td_safe 1
execute if score #biome td_safe matches 100.. as @a at @s if dimension test:test run function test:quiet_biomes
execute if score #biome td_safe matches 100.. run scoreboard players set #biome td_safe 0
