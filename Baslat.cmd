@echo off
setlocal
cd /d "%~dp0"
title Ders Pusulasi Beta 1.0 - Yerel Web Surumu

echo ==================================================
echo DERS PUSULASI - BETA 1.0
echo YEREL WEB SURUMU
echo ==================================================
echo Kayit dosyasi: data.json (bu klasorde)
echo Internet veya Node.js gerekmez.
echo Tarayici penceresi bu CMD penceresi acik kaldigi surece calisir.
echo Uygulamayi kapatmak icin bu pencerede Ctrl+C basin.
echo.

if not exist "docs\index.html" (
  echo HATA: docs\index.html bulunamadi.
  pause
  exit /b 1
)

if not exist "Baslat.ps1" (
  echo HATA: Baslat.ps1 bulunamadi.
  pause
  exit /b 1
)

if not exist "data.json" if exist "data-save.json" copy "data-save.json" "data.json" >nul

echo Yerel web sunucusu baslatiliyor...
echo.
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0Baslat.ps1"
if errorlevel 1 (
  echo.
  echo Uygulama baslatilamadi. Yukaridaki hata mesajini kontrol et.
  pause
)
endlocal
