execute as @e[type=#test:natural_mobs,distance=..128,nbt=!{PersistenceRequired:1b}] unless data entity @s CustomName unless data entity @s Owner unless data entity @s owner run kill @s
