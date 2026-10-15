$source = "c:\Users\Vonagre\Documents\Programacion\Projects\JS_TS_Projects\projects_2\UmaMusume_Api\data\temp"
$dest = "c:\Users\Vonagre\Documents\Programacion\Projects\JS_TS_Projects\projects_2\UmaMusume_Api\src\types\tempData"
New-Item -ItemType Directory -Force -Path $dest

$files = Get-ChildItem -Path $source -Filter *.json
foreach ($file in $files) {
    $name = "raw" + (Get-Culture).TextInfo.ToTitleCase($file.BaseName.Replace("_", "").Replace("-", ""))
    $inFile = $file.FullName
    $outFile = Join-Path -Path $dest -ChildPath "$name.ts"
    Write-Host "Generating types for $name..."
    npx --yes quicktype --just-types --lang ts -o $outFile $inFile
}
