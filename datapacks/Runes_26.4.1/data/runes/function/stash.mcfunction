$execute unless data storage runes:vault p$(id) run data modify storage runes:vault p$(id) set value []
execute positioned ~ ~1 ~ as @e[type=minecraft:item,distance=..2.2,nbt={Item:{components:{"minecraft:enchantments":{"runes:soul":1}}}}] unless data entity @s Thrower unless data entity @s Owner run function runes:capture
$execute if data storage runes:vault p$(id)[0] run tag @s add rn_wait
