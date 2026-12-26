scoreboard players reset @s rn_dead
execute store result storage runes:io key.id int 1 run scoreboard players get @s rn_id
function runes:stash with storage runes:io key
