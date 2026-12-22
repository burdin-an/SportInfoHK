# WebSocket для пульта и титров

Основные команды хоккейного матча. Полный список находится в `FuncWorks` файла [SportInfoHK.php](../SportInfoHK/SportInfoHK.php). Клиенты используют `ws://hk.local.ru:80/websocket/` на локальном ПК.

## Сообщения

Запрос содержит `Action`, ответ — `dAction`. Регистр имён важен. `Board` задаёт выход, например `OBS`. Пакеты с `Board: "All"` обрабатывают все выходы. `TeamPosition` принимает `Left` или `Right`. При изменении истории передавайте текущий `EventUID`. Значения ID и номеров игроков отправляйте числами.

Большинство обновлений сервер рассылает подключённым клиентам. Отбирайте данные по UID, команды титров — по выходу. После переподключения запрашивайте актуальное состояние.

| Запрос | Результат |
| --- | --- |
| `CreateEvent`, `CreateTeamList` | Передайте выбранную лигу в `Value.GameLeague`. Пустая строка создаёт запись без лиги. При `null` («Все лиги»), отсутствии поля или старом формате `Value: false` сервер назначает ЮХЛ |
| `GetTeam`, `SaveTeamList` | Лига приходит в `TeamInfo.Team.GameLeague`. При сохранении передайте её в `Value.Team.GameLeague`. Пустая строка очищает лигу |
| `GetTeamsList` | Лига команды доступна в `ListTeams[UID].GameLeague` и в `TeamArray[UID].GameLeague` ответа на `GetAllDBEvent` |
| `GetEventsList` | В `ListEvents` у каждого матча есть `GameLeague` и `GameStage`. Поле `Name` сохраняет прежний формат |
| `GetAllDBEvent`, `SaveEvent` | Лига и этап приходят в `ListAllDBEvent.Event`. Для сохранения передайте их в `Value.Event` вместе с остальными данными матча. Пустая строка очищает значение |
| `GetCurrentEvent` | `ListCurrentEvent` с матчем в `Event`. После уведомления `ChangeCurrentEvent` запросите его снова |
| `SetScoreMode` | `Value` равен `auto` или `manual`. Ответ `ScoreModeChanged` с `Event`, при несовпадении матча — `ListCurrentEvent` |
| `UpdateScore` | В режиме `auto` сервер принимает пакет контроллера и рассылает `UpdateScore` с `EventDB`. В режиме `manual` пакет игнорируется |
| `CountPlayerPlus`, `CountPlayerMinus` | Ручное изменение счёта выбранной стороны |
| `PeriodPlus`, `PeriodMinus` | Ручное изменение периода |
| `ShowBoardCount`, `HideCount` | Показ и снятие верхнего счёта |

Входной `UpdateScore` содержит поля верхнего уровня `ScoreLeft`, `ScoreRight`, `Period`, `Min`, `Sec`, `MSec`, `Status`, `Type`, `AlarmMain`, `AlarmTeam`, `AlarmRef`, `AlarmShort`, `PowerPlay`. Структуру обработанного состояния см. в [DATABASE](DATABASE.md).

## Буллиты

Для команд пульта передавайте `EventUID` текущего матча и выбранный `Board`. [Shootout.php](../SportInfoHK/Shootout.php) рассчитывает серию отдельно от основного счёта.

| Команда | Действие |
| --- | --- |
| `SetShootoutMode` | `Value` равен 3 или 5. Введённые броски сохраняются. Ответ — `ShowBoardShootoutUpdate` |
| `SetShootoutFirst` | `TeamPosition` задаёт первую команду до начала серии. `Value` не требуется. Пока есть записанные броски, смена первой команды запрещена |
| `ResumeShootout` | При `NeedsReview=true` возвращает сохранённые попытки в расчёт после исправления. Значение не требуется |
| `ShowBoardShootoutUpdate` | Для стороны `TeamPosition` поле `Value` имеет вид `номер-код`. `2-1` — гол во второй попытке, `2-2` — промах, `2-0` — отмена. Скрытая таблица остаётся скрытой |
| `ShowBoardShootout`, `HideShootout` | Показ актуальной серии и снятие без сброса бросков |

В `Shootout.Left` и `Right` хранятся 1 за гол, 0 за промах и `null` для пропуска. `Taken` — число засчитанных бросков каждой стороны. `Round` определяет отображаемую пару. `NextRound` задаёт границу доступных колонок пульта. `CurrentPair` и `PairFirst` — номер текущей пары и первая команда в ней. `NextSide` указывает, кто бросает, и равен `null` при победе или ожидании подтверждения. `Excluded` — количество временно исключённых попыток.

Для новой попытки используйте только `CurrentPair` и `NextSide`. Для исправления укажите номер и сторону уже введённой попытки. После ничьей в основной серии очерёдность сохраняется до победы. Следующий бросок открывает единственную дополнительную колонку. В дополнительных раундах победитель определяется после завершения пары. Настройки и исправления возвращают `ShowBoardShootoutUpdate`. Ошибки ввода возвращаются как `ShootoutError`. [Пример работы оператора](MHL-12.md).

## Голы

1. Каждое нажатие `ShowBoardGoal` или `ShowBoardGoal2` в активном матче запускает эффект и создаёт черновик. Оба сообщения несут `UID` и `GoalHistory`. Повторное нажатие создаст ещё одну запись.
2. Комментатор или оператор заполняет черновик через `EditGoalHistory`. Для гола без черновика используется `AddGoalHistory` без `Value.ID`. Изменение одного счёта не создаёт черновик.
3. Сервер рассылает `GoalHistoryChanged` с `UID` и полной историей. При добавлении и правке инициатор получает `GoalSaved` или `GoalError` с полем `Message` при ошибке. Рассылка истории предшествует записи в файл.
4. В `DeleteGoalHistory`, `ShowGoalHistory` и `ShowGoalHistoryTop` поле `Value` — ID записи. Удаление не корректирует счёт. Показ не создаёт новый гол. Для незаполненного черновика показ пропускается.

Пример заполнения существующей записи на тестовом матче

```json
{
  "Action": "EditGoalHistory",
  "Board": "OBS",
  "EventUID": "demo",
  "TeamPosition": "Right",
  "Value": {
    "ID": 4, "Num": 46, "Assists": [49, 95],
    "GameMin": 4, "GameSec": 4, "Strength": "ES",
    "Score": {"Left": 1, "Right": 1}
  }
}
```

На вкладке «Титры» управление карточками доступно только в окнах «Игрок», «Тренер», «Голы» и «Удаления». Автора гола и удалённого игрока выбирают по записи в истории.

Кнопка «Игрок» открывает поиск по номеру и фамилии в обоих составах. «Показать» отправляет `ShowBoardTeamPlayer` с выбранным `Board`, стороной `TeamPosition` и номером игрока в `Value`. Сервер передаёт экрану данные игрока с логотипом команды в `Value`. Повторный показ заменяет карточку. «Снять титр» отправляет `HideTeamPlayer`. Закрытие окна оставляет титр на экране.

Окно «Тренер» показывает имена из составов обеих команд. Для показа используется только `ShowBoardTeamTrainer` с `Board` и `TeamPosition`. Экран берёт имя из `Team.Trainer` и логотип из `Team.Logo`. Без имени показ недоступен. Повторный показ заменяет карточку. Закрытие окна сохраняет титр, для снятия используется `HideTeamTrainer`.

| История | Команда экрана | Снятие |
| --- | --- | --- |
| `ShowGoalHistoryTop` | `ShowBoardGoalTop`, запись в `Value.Goal` | `HideGoalTop` |
| `ShowGoalHistory` | `ShowBoardPlayerGoal` | `HidePlayerGoal` |
| `ShowPowerPlayHistory` | `ShowBoardTeamPlayerEjection`, длительность в `Value.PenaltyTime` | `HidePlayerEjection` |

## Удаления и планировщик

- `AddPowerPlayHistory` принимает `Value` вида `{"Num":7,"Min":2,"Sec":0}`. Длительность от 00:01 до 99:59. `DeletePowerPlayHistory` принимает ID. Ответы — `PowerPlayHistoryChanged` с последними десятью записями или `PowerPlayError`.
- Автоматическое обнаружение новых удалений выполняет `UpdatePowerPlayHistory`. Перенос номера между строками одной стороны не должен создавать повтор. События `PowerPlayAdd` и `PowerPlayEnd` соответствуют новому удалению и окончанию последнего удаления обеих команд.
- `GetTriggers` возвращает `ListTriggers` с `Revision` и `Triggers`. Для `SaveTriggers` передайте оба поля. При `TriggerError` проверьте сообщение и актуальность ревизии.

## Companion

Для независимого управления создайте четыре кнопки отправки WebSocket-сообщений. Пример для выхода OBS и записи с ID 37. В двух командах показа подставляйте актуальный ID записи из истории. При скрытии ID не нужен.

| Кнопка | Сообщение |
| --- | --- |
| Показать верхний | `{"Action":"ShowGoalHistoryTop","Board":"OBS","Value":37}` |
| Скрыть верхний | `{"Action":"HideGoalTop","Board":"OBS"}` |
| Показать нижний | `{"Action":"ShowGoalHistory","Board":"OBS","Value":37}` |
| Скрыть нижний | `{"Action":"HidePlayerGoal","Board":"OBS"}` |

Каждый титр остаётся на экране до своей команды снятия. `HideCount` скрывает только счёт. `Clear` очищает все титры выбранного выхода. Для показа из истории используйте команды из таблицы. Команды `ShowBoardGoal` и `ShowBoardGoal2` создают новые записи.

`UpdateHistoryVariables` пишет в соединение `COMPANION_ADDRESS` переменные `GOAL1_ID`, `GOAL1_TEXT` и `PPL1_ID`, `PPL1_TEXT`. Индексы от 1 до 10, первый — самое новое событие. Свободные позиции очищаются. Выводите текст, а в команды показа передавайте значение `_ID`. Для принудительной синхронизации служат `UpdateGoalHistory` и `UpdatePPL`.
