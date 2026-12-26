execute as @e[type=minecraft:item,tag=!warden_egg.checked,nbt={Item:{id:"minecraft:dragon_egg",count:1}}] at @s if block ~ ~ ~ minecraft:torch run execute if random_chance 0.1 run data modify entity @s Item.count set value 2
execute as @e[type=minecraft:item,tag=!warden_egg.checked,nbt={Item:{id:"minecraft:dragon_egg",count:1}}] at @s if block ~ ~-1 ~ minecraft:torch run execute if random_chance 0.1 run data modify entity @s Item.count set value 2
tag @e[type=minecraft:item,tag=!warden_egg.checked,nbt={Item:{id:"minecraft:dragon_egg"}}] add warden_egg.checked
execute as @e[type=minecraft:item,tag=!warden_egg.checked,nbt={Item:{id:"minecraft:dragon_egg",count:1}}] at @s if block ~ ~ ~ minecraft:torch run data modify entity @s Item.count set value 2
execute as @e[type=minecraft:item,tag=!warden_egg.checked,nbt={Item:{id:"minecraft:dragon_egg",count:1}}] at @s if block ~ ~-1 ~ minecraft:torch run data modify entity @s Item.count set value 2
tag @e[type=minecraft:item,tag=!warden_egg.checked,nbt={Item:{id:"minecraft:dragon_egg"}}] add warden_egg.checked
