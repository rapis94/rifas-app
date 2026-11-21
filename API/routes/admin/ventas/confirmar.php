<?php 
execQuery("UPDATE venta SET estado='confirmado' WHERE id=?", [$_POST["id"]]);