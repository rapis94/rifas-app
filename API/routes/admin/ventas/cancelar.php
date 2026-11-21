<?php 
execQuery("UPDATE venta SET estado='cancelado' WHERE id=?", [$_POST["id"]]);
execQuery("UPDATE numero SET estado='disponible' WHERE idVenta=?", [$_POST["id"]]);
