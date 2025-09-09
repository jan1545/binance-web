$pagesPath = "src/pages"
$files = Get-ChildItem -Path $pagesPath -Filter *.jsx

foreach ($file in $files) {
    $fullPath = Join-Path $pagesPath $file.Name
    $content = Get-Content $fullPath -Raw

    # Skip if already wrapped
    if ($content -match "className="page-container"") {
        Write-Host "Already wrapped: $($file.Name)"
        continue
    }

    # Match the return block
    $pattern = "return\s*\(([\s\S]*?)\);"
    if ($content -match $pattern) {
        $originalReturn = $matches[0]
        $innerContent = $matches[1]

        # Wrap with page-container
        $wrappedReturn = "return (n  <div className="page-container`">`n$innerContent`n  </div>`n);"
        $newContent = $content -replace $pattern, $wrappedReturn

        # Save updated file
        Set-Content -Path $fullPath -Value $newContent
        Write-Host "Wrapped: $($file.Name)"
    } else {
        Write-Host "No return block found in: $($file.Name)"
    }
}
