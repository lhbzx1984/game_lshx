@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -Command "if (!$env:ARK_API_KEY) { $secret=Read-Host 'Volcengine Ark API Key' -AsSecureString; $env:ARK_API_KEY=[System.Net.NetworkCredential]::new('', $secret).Password }; node generate.mjs hit"
pause

