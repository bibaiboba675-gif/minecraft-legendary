execute store result storage runes:io key.id int 1 run scoreboard players get @s rn_id
data modify storage runes:io parcel.owner set from entity @s UUID
function runes:take with storage runes:io key
