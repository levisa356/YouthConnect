<?php
$name = $_POST["name"];
$email = $_POST["email"];
$type = $_POST["type"];

$file = fopen("data.txt", "a");
fwrite($file, "$name | $email | $type\n");
fclose($file);

header("Location: success.html");
?>