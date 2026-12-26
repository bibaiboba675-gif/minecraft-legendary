data remove storage test:tmp return
$data modify storage test:tmp return set from storage test:returns p$(id)
execute if data storage test:tmp return.dimension run function test:teleport_back with storage test:tmp return
