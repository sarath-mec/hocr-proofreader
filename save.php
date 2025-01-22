<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $hocr = $_POST['hocr'];
  
  // Validate and sanitize the hocr data here if needed.

  $filename = "output.hocr"; // Or generate a unique filename
  $file = fopen($filename, "w") or die("Unable to open file!");
  fwrite($file, $hocr);
  fclose($file);

  echo "File saved successfully as " . $filename;
} else {
  echo "Invalid request method.";
}
?>