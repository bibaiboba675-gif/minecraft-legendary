$execute if block $(x) 64 $(z) minecraft:air store success storage test:tmp placed int 1 run setblock $(x) 64 $(z) minecraft:chest{LootTable:"test:treasure"}
$execute if data storage test:tmp {placed:1} run data modify storage test:world chests."$(x)_$(z)" set value 1b
data modify storage test:tmp placed set value 0
