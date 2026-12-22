# Карта проекта SportInfoHK

[Задачи](TASKS.md) · [Этапы](ROADMAP.md) · [Локальный запуск](docs/ARCHITECTURE.md) · [Проверки](docs/TESTING.md)

## Путь команды

```text
html/admin/Panel.html → admin/js/Panel.js ──┐
html/GoalAdd.html     → js/GoalAdd.js ──────┤
Контроллер табло      → UpdateScore ────────┘
                        ↓ /websocket/
SportInfoHK/SportInfoHK.php → FuncWorks
    ├─ ReadDBEvent / WriteDBEvent ↔ DB/Events/
    ├─ SchedulerEvent → планировщик
    ├─ UpdateHistoryVariables → Companion
    └─ dAction → клиенты пульта, комментатора и экрана
                       ↓
html/TV.html → js/TVConfigure.js → js/BoardAnimationManager.js → js/TVMain.js
                       ↓
html/templateDefault/MHL2024/ → template.js + template.css
```

## Поиск по задаче

Пути браузерной части указаны от [html](html/). Все функции PHP в таблице находятся в [SportInfoHK.php](SportInfoHK/SportInfoHK.php).

| Что меняем | Где начать | Что проверить рядом |
| --- | --- | --- |
| Выбор и загрузка матча | [admin/js/index.js](html/admin/js/index.js), [admin/js/Events.js](html/admin/js/Events.js) | `ReadEventSelect`, `ReadDBEvent`, `ChangeCurrentEvent`, [файлы БД](docs/DATABASE.md) |
| Составы и справочники | [admin/js/Teams.js](html/admin/js/Teams.js), [js/Commentator.js](html/js/Commentator.js) | `ReadDBTeam`, `DBTeamsList`, `Players[].Key` |
| Режим счёта, сигналы контроллера | [admin/js/Panel.js](html/admin/js/Panel.js), `EditCurrentEvent` | `SetScoreMode`, `UpdateScore`, `PowerPlay`, `CountFixPeriod` |
| Ввод гола | [GoalAdd.html](html/GoalAdd.html), [js/GoalAdd.js](html/js/GoalAdd.js), [css/GoalAdd.css](html/css/GoalAdd.css) | `openGoal`, `save`, `NewGoalEntry`, `SaveGoalDetails`, `editGoal` на пульте |
| Истории и команды показа | [admin/Panel.html](html/admin/Panel.html), [admin/js/Panel.js](html/admin/js/Panel.js) | `SendData`, `EditPlayerHistory`, `UpdatePowerPlayHistory`, [API](docs/API.md) |
| Триггеры | [admin/js/Trigger.js](html/admin/js/Trigger.js) | `NormalizeTriggers`, `WriteTriggerFile`, `SchedulerEvent` |
| Буллиты | [Shootout.php](SportInfoHK/Shootout.php), `UpdateShootoutState` на пульте | `FuncWorks`, `showBoardShootoutUpdate`, `FS_BoardShootout`, [тест двух режимов](tests/shootout.php), [ревизия MHL-12](docs/MHL-12.md) |
| Канал, шаблон и фон | [js/TVConfigure.js](html/js/TVConfigure.js), [TV.html](html/TV.html) | `Type`, `Template`, `Key`, `Static`, локальный `js/TypeList-local.js` |
| Показ и снятие | [js/TVMain.js](html/js/TVMain.js) | `requestBoard`, `boardOpen`, [BoardAnimationManager](html/js/BoardAnimationManager.js), `AnimLastIn` и `AnimLastOut` |
| Сменные шаблоны | [Стандарт и ревизия](docs/TEMPLATE_STANDARD.md) | Контракт разметки, данные, маркеры анимаций, ограничения MHL2024 |
| Верхние плашки | [template.js](html/templateDefault/MHL2024/template.js), [template.css](html/templateDefault/MHL2024/template.css) | `FS_BoardCount`, `FS_BoardGoalTop`, `showGoalTop`, `playScoreEffect`, [правила шаблона](docs/TEMPLATES.md) |

## Быстрый поиск

Для поиска определений и ссылок используйте [Serena](docs/SERENA.md), если она подключена. Для строковых команд WebSocket и привязок Vue удобен поиск из корня проекта.

```powershell
rg -n 'ShowGoalHistoryTop|ShowBoardGoalTop' html/admin/Panel.html SportInfoHK/SportInfoHK.php html/js/TVMain.js
rg -n 'transition\(|AnimLast(In|Out)' html/js/BoardAnimationManager.js html/templateDefault/MHL2024/template.css
rg -n 'MHL-0[12]' TASKS.md ROADMAP.md
```

При переносе файлов и переименовании ключевых функций исправляйте соответствующую строку карты. Номера строк лучше получать поиском в текущей версии.
