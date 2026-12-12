@echo off
cd /d "%~dp0"
if not exist node_modules\@angular\core\package.json (
  call npm.cmd ci --no-audit --no-fund
  if errorlevel 1 goto error
)
if not exist dist\index.html (
  call npm.cmd run build
  if errorlevel 1 goto error
)
echo Abre en tu navegador la direccion que aparece a continuacion.
call npm.cmd start
:error
pause
