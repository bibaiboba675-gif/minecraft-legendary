execute store result score @s rn_tmp run data get entity @s PickupDelay
execute if score @s rn_tmp matches 36..40 run function runes:save with storage runes:io key
