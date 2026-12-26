$execute store success score @s rn_tmp run data modify storage runes:vault p$(id) append from entity @s Item
execute if score @s rn_tmp matches 1 run kill @s
