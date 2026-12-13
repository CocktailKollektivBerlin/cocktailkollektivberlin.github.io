# Prepares web-sized images from the originals in /Images.
# Run from the project folder:  powershell -ExecutionPolicy Bypass -File tools\prepare-images.ps1
# (Only needed for the first setup - later you can upload resized photos directly.)

$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
Set-Location $root
Add-Type -ReferencedAssemblies System.Drawing -Path "$PSScriptRoot\ImageTools.cs"

$img = "assets\img"

# --- Logo + favicons ---
[ImageTools]::Logo("$root\Images\Logos\CKB sticker transparent.png", "$root\$img", "$root\assets\icons")

# --- Residents: portrait 4:5 crops (file, output, focusX, focusY, zoom) ---
$residents = @(
  @('Images\Residents\Kent Christopher\Kent Christopher_2026-07-18_side.jpg', 'kent-christopher', 0.27, 0.42, 1.4),
  @('Images\Residents\Professor Grey\Professor Grey_2026-10-03.jpg',          'professor-grey',   0.40, 0.50, 1.3),
  @('Images\Residents\Tumblernaut\Tumblernaut_2026-05-01.jpg',                'tumblernaut',      0.55, 0.50, 1.2),
  @('Images\Residents\Wolf Ramsen\Wolf Ramsen_2025-05-01_zoomed in.jpg',      'wolf-ramsen',      0.47, 0.50, 1.2),
  @('Images\Residents\Xemov\Xemov_2026-07-05.jpg',                            'xemov',            0.50, 0.45, 1.0)
)
foreach ($r in $residents) {
  [ImageTools]::Crop("$root\$($r[0])", "$root\$img\residents\$($r[1]).jpg", 960, 1200, $r[2], $r[3], $r[4], 78)
}

# --- Backgrounds ---
[ImageTools]::Resize("$root\Images\Residents\Wolf Ramsen\Wolf Ramsen_2025-05-01_zoomed out.jpg", "$root\$img\hero.jpg", 2000, 72)
[ImageTools]::Resize("$root\Images\Residents\Professor Grey\Professor Grey_2026-10-03.jpg", "$root\$img\manifesto.jpg", 2000, 70)

# --- Mixology / cocktails (resized only, the page crops them) ---
Get-ChildItem -Recurse "Images\Cocktails" -Include *.jpg | Where-Object { $_.FullName -notmatch 'Do not use' } | ForEach-Object {
  $slug = $_.BaseName.ToLower() -replace '[^a-z0-9]+', '-' -replace '^-|-$', ''
  [ImageTools]::Resize($_.FullName, "$root\$img\mixology\$slug.jpg", 1400, 78)
  $slug
}
