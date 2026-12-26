$execute unless data storage runes:vault p$(id)[0] run return run tag @s remove rn_wait
$data modify storage runes:io parcel.stack set from storage runes:vault p$(id)[0]
scoreboard players set #delivered rn_tmp 0
function runes:deliver with storage runes:io parcel
$execute if score #delivered rn_tmp matches 1 run data remove storage runes:vault p$(id)[0]
