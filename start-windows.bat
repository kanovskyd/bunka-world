@echo off
rem Starts a local web server for bunka.world and opens it in the browser.
cd /d "%~dp0"
where py >nul 2>nul && (py serve.py) || (python serve.py)
pause
