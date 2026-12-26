data modify storage test:tmp entry.dimension set value "minecraft:the_nether"
function test:save_entry
execute in test:test run tp @s 0.5 65 3.5
title @s actionbar {"text":"test","color":"light_purple"}
