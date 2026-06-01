$src = "C:\Users\Lenovo\.cursor\projects\empty-window\assets\c__Users_Lenovo_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_Gemini_Generated_Image_qe4i6nqe4i6nqe4i-bfd68253-8167-4a9b-866f-3023474b73f0.png"
$destDir = Join-Path $PSScriptRoot "..\public\assets"
$dest = Join-Path $destDir "profile.png"
New-Item -ItemType Directory -Force -Path $destDir | Out-Null
Copy-Item -Path $src -Destination $dest -Force
Write-Host "Photo copiée vers $dest"
