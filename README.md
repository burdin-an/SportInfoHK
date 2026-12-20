# SportInfoHK

Система телевизионной графики для хоккея. PHP-сервер на Workerman передаёт
состояние матча через WebSocket. В каталоге `html` находятся панель управления,
титры для ТВ и OBS, табло, таймер и экран комментатора.

## Развёртывание на Windows

Исходники для разработки находятся в `C:\Deploy\SportInfoHK`. На рабочем ПК
корень установки — `C:\SportInfo`. При обновлении сохраняйте локальные файлы
и каталоги с данными. Перед переходом со старой версии сделайте копию
`SportInfoHK\Events.ini`, поскольку Git перестал отслеживать этот файл.

1. Разместите каталоги `html` и `SportInfoHK` в корне установки. Для PHP x64
   используется `php-x64`, для nginx — `nginx`.
2. В каталоге `SportInfoHK` выполните `composer install`. Создайте пустые
   каталоги `DB\Events`, `DB\Teams` и `logs`, если их ещё нет.
3. Для новой установки скопируйте `config-local-distr.ini` в `config-local.ini`
   и при необходимости `Events-distr.ini` в `Events.ini`. Проверьте параметры табло.
4. Разместите Font Awesome Free 6.0.0 в `html\fontawesome` с папками `css`
   и `webfonts`. Если нет файла `html\js\TypeList-local.js`, скопируйте
   в него `html\js\TypeList.example.js` и настройте список титров.
   В `html` создайте каталоги `LogoPlaceLocal`, `LogoTeamLocal`,
   `PhotoPlayersLocal`, `PhotoJudgesLocal` и `PhotoCommentatorsLocal`.
5. Настройте nginx на порт 80 с корнем сайта `C:/SportInfo/html`.
   Для `/websocket/` включите проксирование WebSocket на PHP-сервер
   (по умолчанию `127.0.0.1:8200`). Запустите nginx.
6. В PowerShell запустите сервер из каталога приложения.

```powershell
Set-Location C:\SportInfo\SportInfoHK
& C:\SportInfo\php-x64\php.exe .\SportInfoHK.php
```

Откройте [панель управления](http://localhost/) и [экран титров](http://localhost/TV.html).

## Разработка

Изменения проходят проверку в `debug`. В `master` переносятся готовые версии.
Из базы в Git хранятся только три штатных справочника `*-default.json`.
Матчи, составы, локальные настройки, фотографии и пользовательские логотипы
остаются на рабочем ПК. Для их переноса нужна отдельная резервная копия.
