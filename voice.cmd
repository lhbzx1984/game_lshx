@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -Command "if (!$env:DOUBAO_API_KEY) { $secret=Read-Host 'Doubao API Key' -AsSecureString; $env:DOUBAO_API_KEY=[System.Net.NetworkCredential]::new('', $secret).Password }; node voice.mjs"
pause

