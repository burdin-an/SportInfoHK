@ECHO OFF
chcp 65001
color 0a
D:


ECHO.
ECHO.Проверяем версию ОС ...
IF "%PROCESSOR_ARCHITECTURE%"=="x86" (set bit=x86) ELSE (set bit=x64)
ECHO.%bit%
ECHO.
ECHO.Запускаем Информационный сервер ...
cd %~dp0SportInfoHK\SportInfoHK\
"%~dp0php-%bit%\php.exe" "%~dp0SportInfoHK\SportInfoHK.php"

pause