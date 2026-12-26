scoreboard players set @s td_cool 100
execute if dimension test:test run return run function test:back
execute if dimension minecraft:overworld run function test:enter_overworld
execute if dimension minecraft:the_nether run function test:enter_nether
execute if dimension minecraft:the_end run function test:enter_end
