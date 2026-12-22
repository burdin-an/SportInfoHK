<?php
/**
 * Проект "Информатор спортивных соревнований: Хоккей"
 *
 * Licensed under The MIT License
 * For full copyright and license information, please see the MIT-LICENSE.txt
 * Redistributions of files must retain the above copyright notice.
 *
 * @author    Бурдин А.Н. <support@it-sakh.net>
 * @copyright Бурдин А.Н. <support@it-sakh.net>
 * @link      http://www.it-sakh.info/SportInfo/
 * @link      https://github.com/burdin-an/SportInfoHK
 * @license   http://www.opensource.org/licenses/mit-license.php MIT License
 * @version   1.0.5
 */

setlocale(LC_CTYPE, 'ru_RU.UTF-8');
error_reporting(E_ALL ^ E_WARNING);

require_once __DIR__ . '/vendor/autoload.php';
require_once __DIR__ . '/Shootout.php';
use Workerman\Worker;
use Workerman\Lib\Timer;

$ini             = [];
$EventSelect     = 0;
$Start_time      = 1;
// Планировщик
$TriggerDB       = [];
//Структура базы мероприятия
$EventDB         = [];
//Список мероприятий
$EventDBList     = [];
//Структура базы мероприятия по умолчанию.
$EventDBDefault = [
	'DBVersion'   => 13,
	'dAction'     => 'None',
	'GameOver'    => 0,
	'GameOverTemp' => 0,
	'GameLeague'  => '',
	'GameStage'   => '',
	'GameName'    => [
		'UID' => '',
		'FullName' => '',
		'ShortName' => '',
		'Desc' => '',
		'Template' => '',
	],
	'GameDate'    => '',
	'GameTime'    => '',
	'GameWeather' => [
		'Temperature' => 10,
		'Cloudiness'  => 0,
		'PrecipitationType' => 0,
		'PrecipitationIntensity' => 0,
		'Storm' => 0
	],
	'GamePlace'   => [
		'UID' => '',
		'FullName' => '',
		'ShortName' => '',
		'FullNameOneLine' => '',
		'Place' => '',
		'Desc' => '',
		'Logo' => '',
	],
	'PlayerLeft' => [
		'UID' => '',
		'FullName' => '',
		'ShortName' => '',
		'Desc' => '',
		'Logo' => '',
		'Place' => '',
		'Boss' => '',
		'Trainer' => '',
		'Administrator' => '',
		'Players' => [
			[
				"PID" => 0,
				"Enable" => 0,
				"Starting5Enable" => 0,
				"Position" => "",
				"Role" => "",
				"Photo" => "",
				"FullName" => ""
			]
		]
	],
	'PlayerRight' => [
		'UID' => '',
		'FullName' => '',
		'ShortName' => '',
		'Desc' => '',
		'Logo' => '',
		'Place' => '',
		'Boss' => '',
		'Trainer' => '',
		'Administrator' => '',
		'Players' => [
			[
				"PID" => 0,
				"Enable" => 0,
				"Starting5Enable" => 0,
				"Position" => "",
				"Role" => "",
				"Photo" => "",
				"FullName" => ""
			]
		]
	],
	'ScoreMode' => 'auto',
	'Score' => [
		'Left'  => -1,
		'Right' => -1
	],
	'Period' => -1,
	'Timer' => [
		'Status' => -1,
		'Type' => -1,
		'Min'  => -1,
		'Sec'  => 0,
	],
	'CountFixPeriod' =>  [
		1 => [
			'Left'  => -1,
			'Right' => -1
		],
		2 => [
			'Left'  => -1,
			'Right' => -1
		],
		3 => [
			'Left'  => -1,
			'Right' => -1
		],
		4 => [
			'Left'  => -1,
			'Right' => -1
		],
		5 => [
			'Left'  => -1,
			'Right' => -1
		],
		6 => [
			'Left'  => 0,
			'Right' => 0
		]
	],
	'JudgeFirst' => [
		'UID'      => "",
		'Number'   => 0,
		'FullName' => ""
	],
	'JudgeSecond' => [
		'UID'      => "",
		'Number'   => 0,
		'FullName' => ""
	],
	'JudgeThird' => [
		'UID'      => "",
		'Number'   => 0,
		'FullName' => ""
	],
	'JudgeFourth' => [
		'UID'      => "",
		'Number'   => 0,
		'FullName' => ""
	],
	'Commentators' => [
		"1" => [
			'UID'      => "",
			'FullName' => ""
		],
		'2' => [
			'UID'      => "",
			'FullName' => ""
		],
	],
	'PowerPlayHistory' => [],
	'PowerPlayLastID' => 0,
	'GoalHistory' => [],
	'GoalLastID' => 0,
	'PowerPlay' => [
		'Left' => [
			'Line1'  => [
				'Upd' => 0,  // 0 - нет удаления, 1 - добавлен, 2 - удален, 3 - обновить
				'Num' => 0,
				'Min' => 0,
				'Sec' => 0,
			],
			'Line2'  => [
				'Upd' => 0,
				'Num' => 0,
				'Min' => 0,
				'Sec' => 0,
			],
			'Count' => 0,
			'Min' => 0,
			'Sec' => 0
		],
		'Right' => [
			'Line1'  => [
				'Upd' => 0,  // 0 - нет удаления, 1 - добавлен, 2 - удален, 3 - обновить
				'Num' => 0,
				'Min' => 0,
				'Sec' => 0,
			],
			'Line2'  => [
				'Upd' => 0,
				'Num' => 0,
				'Min' => 0,
				'Sec' => 0,
			],
			'Count' => 0,
			'Min' => 0,
			'Sec' => 0
		],
		'OneLine' => [
			'Position' => 'Left', // Left, Right, Both 
			'Min' => 0,
			'Sec' => 0
		]
	],
	'Shootout' => [
		'Mode'      => 3, // 3 или 5
		'First'     => 'Left',
		'Winner'    => null,
		'Finished'  => 0,
		'isPrimary' => true,
		'Round'     => 0,
		'Left'      => [],
		'Right'     => [],
	],
	'AlarmMain' => 0,
	'AlarmTeam' => 0,
	'AlarmRef' => 0,
	'AlarmShort' => 0,
];

$DBDefaultArrayCommentator = [
	0 => [
		"ShortName" => '',
		"FullName"  => '',
		"Photo"     => '',
		"Desc"      => ''
	]
];
$DBDefaultArrayJudge = [
	0 => [
		"Number"    => 0,
		"ShortName" => '',
		"FullName"  => '',
		'Photo'     => '',
		"Desc"      => ''
	]
];
$DBDefaultArrayGamePlace = [
	'ShortName' => '',
	'FullName'  => '',
	'Place'     => '',
	'Desc'      => '',
	'Logo'      => ''
];
$DBDefaultArrayGameName = [
	'ShortName' => '',
	'FullName'  => '',
	'Desc'      => ''
];

define("CONFIG_FILE_DEFAULT", "config-default.ini");
define("CONFIG_FILE_LOCAL",   "config-local.ini");

function ReadConfigFile () {
	global $ini;
	// Обрабатываем конфигурационный файл по умолчанию.
	if (file_exists(__DIR__ . '/' . CONFIG_FILE_DEFAULT)) {
		$configDefault = parse_ini_file(__DIR__ . '/' . CONFIG_FILE_DEFAULT);
	}
	else {
		echo "Не удалось прочитать конфигурационный файл.\n";
		exit;
	}
	// Обрабатываем локальный конфигурационный файл
	if (file_exists(__DIR__ . '/' . CONFIG_FILE_LOCAL)) {
		$configLocal = parse_ini_file(__DIR__ . '/' . CONFIG_FILE_LOCAL);
		$ini = array_merge($configDefault, $configLocal);
		unset($configLocal);
	}
	unset($configDefault);

	if (!is_array($ini)) {
		print_r($ini);
		echo "Не удалось прочитать конфигурационный файл1.\n";
		exit;
	}
}
function ReadTriggerFile () {
	global $TriggerDB;

	$json = file_exists(TRIGGER_FILE) ? file_get_contents(TRIGGER_FILE) : '[]';
	if ($json === false || !str_starts_with(ltrim($json), '[')) {
		throw new RuntimeException('Не удалось прочитать список заданий в Trigger-local.json.');
	}
	$TriggerDB = NormalizeTriggers(json_decode($json, true));
	return hash('sha256', $json);
}

// Настройки планировщика общие для всех матчей.
const TRIGGER_FILE = __DIR__ . '/DB/Trigger-local.json';
const TRIGGER_LIMITS = [
	'PowerPlay' => null,
	'min' => 99, 'sec' => 59, 'period' => 99, 'status' => 1, 'type' => 4,
	'AlarmMain' => 1, 'AlarmTeam' => 1, 'AlarmRef' => 1, 'AlarmShort' => 1
];

function NormalizeTriggers($rows) {
	if (!is_array($rows) || !array_is_list($rows)) {
		throw new RuntimeException('Ожидается список заданий.');
	}
	$result = [];
	foreach ($rows as $index => $row) {
		$prefix = 'Задание №' . ($index + 1) . '. ';
		$name = $row['Name'] ?? null;
		$action = $row['Action'] ?? null;
		$enabled = $row['Enabled'] ?? $row['Enable'] ?? null;
		if (!is_string($name) || trim($name) === '') {
			throw new RuntimeException($prefix . 'Укажите название.');
		}
		if (!is_string($action) || !preg_match('~^[0-9]+/[0-9]+/[0-9]+$~D', $action)) {
			throw new RuntimeException($prefix . 'Проверьте адрес кнопки Companion.');
		}
		if (!in_array($enabled, [0, 1, '0', '1', false, true], true)) {
			throw new RuntimeException($prefix . 'Неверное состояние задания.');
		}
		// Поддерживаем и старую запись с условиями на верхнем уровне.
		$conditions = array_diff_key($row, array_flip(['Name', 'Action', 'Enable', 'Enabled']));
		if (array_keys($conditions) === ['Events']) {
			$conditions = $conditions['Events'];
		}
		if (!is_array($conditions) || !$conditions || array_diff_key($conditions, TRIGGER_LIMITS)) {
			throw new RuntimeException($prefix . 'Нужны условия из списка планировщика.');
		}
		foreach ($conditions as $key => $value) {
			if ($key === 'PowerPlay') {
				if (!in_array($value, ['PowerPlayAdd', 'PowerPlayEnd'], true)) {
					throw new RuntimeException($prefix . 'Проверьте событие удаления.');
				}
				continue;
			}
			if (!(is_int($value) || (is_string($value) && ctype_digit($value)))
				|| (int)$value < 0 || (int)$value > TRIGGER_LIMITS[$key]) {
				throw new RuntimeException($prefix . 'Проверьте значение ' . $key . '.');
			}
			$conditions[$key] = (int)$value;
		}
		$result[] = ['Name' => trim($name), 'Enabled' => (int)$enabled, 'Action' => $action, 'Events' => $conditions];
	}
	return $result;
}

function WriteTriggerFile($rows, $revision) {
	global $TriggerDB;

	$rows = NormalizeTriggers($rows);
	$current = file_exists(TRIGGER_FILE) ? hash_file('sha256', TRIGGER_FILE) : hash('sha256', '[]');
	if ($current === false || $revision !== $current) {
		throw new RuntimeException('Список уже изменён. Обновите его перед сохранением.');
	}
	$json = json_encode($rows, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . PHP_EOL;
	$temp = tempnam(dirname(TRIGGER_FILE), 'trg');
	if (!$temp || file_put_contents($temp, $json) !== strlen($json) || !rename($temp, TRIGGER_FILE)) {
		if ($temp) unlink($temp);
		throw new RuntimeException('Не удалось записать Trigger-local.json. Проверьте права на папку DB.');
	}
	$TriggerDB = $rows;
	return hash('sha256', $json);
}

function ReadEventSelect () {
	global $ini;
	global $EventSelect;
	// Если базы нет, то мы ее создаем!
	if (!file_exists(__DIR__ . '/' . $ini['DB_EVENT_SELECT_LOCAL'])) {
		$EventSelect = 0;
		return;
	}
	// Смотрим какой номер выбранного мероприятия
	if ($ini["PrintConsoleInfo"] == "y") {echo "Смотрим какой номер выбранного мероприятия\n";}
	$EventSelect = file_get_contents(__DIR__ . '/' . $ini['DB_EVENT_SELECT_LOCAL']);
	
	if (!$EventSelect) {
		$EventSelect = 0;
		return;
	}
	if (!preg_match('/[a-zA-Z0-9]/', $EventSelect)) {
		$EventSelect = 0;
	}
}
function WriteEventSelect ($EventUID  = false)  {
	global $ini;
	$DBFile = fopen(__DIR__ . '/' . $ini['DB_EVENT_SELECT_LOCAL'], 'w');
	fwrite($DBFile, $EventUID);
	fclose($DBFile);
}
function ReadEventsList () {
	global $ini;
	global $EventDBList;
	empty($EventDBList);
	$EventDBList = [];
	$EventDBList[0]  = [
		"Name" => "Мероприятий нет",
		"File" => null,
		"GameOver" => 0
	];
	$filesList = array_diff(scandir(__DIR__ . '/DB/Events/'), array('.', '..'));
	// Количество созданных мероприятий
	if (count($filesList) < 1) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Нет мероприятий!!!\n";}
		return;
	}

	//Читаем локальный файл cо списком мероприятий
	if ($ini["PrintConsoleInfo"] == "y") {echo "Читаем директорию с файлами мероприятий\n";}
	foreach ($filesList as $item) {
		// Обрабатываем локальный конфигурационный файл c названием игр.
		$tempEventDBListItem = json_decode( file_get_contents(__DIR__ . '/DB/Events/' . $item) , true );
		if (json_last_error() === JSON_ERROR_NONE && !is_array($tempEventDBListItem)) {
			//var_dump("Empty Name");
		}
		else {
			if (array_key_exists("EventName", $tempEventDBListItem)) {
				$EventDBList[$tempEventDBListItem['UID']] = [
					"Name" => $tempEventDBListItem['EventName'],
					"GameLeague" => $tempEventDBListItem['GameLeague'] ?? '',
					"GameStage" => $tempEventDBListItem['GameStage'] ?? '',
					"UID" => $tempEventDBListItem['UID'],
					"GameOver" => array_key_exists("GameOver", $tempEventDBListItem) ? $tempEventDBListItem['GameOver'] : 0,
					"File" => preg_replace('/\.json$/', '', $item),
					"GameDate" => "",
					"GameTime" => "",
					"PlayerLeft"  => [
						"FullName" => $tempEventDBListItem['PlayerLeft']['FullName'],
						"Logo" => $tempEventDBListItem['PlayerLeft']['Logo'],
					],
					"PlayerRight" => [
						"FullName" => $tempEventDBListItem['PlayerRight']['FullName'],
						"Logo" => $tempEventDBListItem['PlayerRight']['Logo'],
					],
				];
			}
		}
	}
	
	$arraySort = [];
	foreach ($EventDBList as $key => $row) {
		$arraySort[$key] = $row['Name'];
	}
	array_multisort($arraySort, SORT_DESC, $EventDBList);
	$arraySort = null;
	unset($arraySort);
	return;
}
//Читаем файл с настройками
ReadConfigFile();
//События, действия
try {
	ReadTriggerFile();
} catch (RuntimeException $error) {
	echo $error->getMessage() . PHP_EOL;
}
//Собираем информацию по всем мероприятиям
ReadEventsList();
//Читаем файл с данными о выбранном мероприятии
ReadEventSelect();
//Надо проверить нахрена я это сделал
function ReadDBEvent($EventUID  = false) {
	global $ini;
	global $EventSelect;
	global $EventDB;
	global $EventDBList;
	global $EventDBDefault;
	$FileName = $EventSelect;
	if ($EventUID) {
		if (array_key_exists($EventUID, $EventDBList) && $EventDBList[$EventUID]) {
			$FileName = $EventDBList[$EventUID]['File'];
		}
	}
	// Проверяем наличие файла
	if (!file_exists(__DIR__ . '/DB/Events/' . $FileName . '.json')) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "1Файла с базой мероприятия нет!!!\n";}
		return false;
	}
	// Читаем файл
	if ($ini["PrintConsoleInfo"] == "y") {echo "2Читаем файл с мероприятием\n";}
	$tempEventDB = json_decode( file_get_contents(__DIR__ . '/DB/Events/' . $FileName . '.json') , true );

	if (!is_array($tempEventDB) || (is_array($tempEventDB) && !array_key_exists('DBVersion',$tempEventDB))) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Не корректная база!!!\n";}
		if ($EventUID) {
			return false;
		}
		if ($ini["PrintConsoleInfo"] == "y") {echo "Не корректная база. Загружаем базу по умолчанию!!!!\n";}
		$EventDB = $EventDBDefault;
		return false;
	}
	$tempEventDB['GameLeague'] ??= '';
	$tempEventDB['GameStage'] ??= '';
	// если запрашивали конкретную базу, то возвращаем её
	if ($EventUID) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Возвращаем запрошенную базу!!!!\n";}
		return $tempEventDB;
	}
	// Загрузка базы в память
	if ($tempEventDB['DBVersion'] == $EventDBDefault['DBVersion']) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "База актуальной версии!\n";}
		$EventDB = $tempEventDB;
		$EventDB['ScoreMode'] ??= 'auto';
		$EventDB['Shootout'] ??= $EventDBDefault['Shootout'];
		RecalculateShootout($EventDB['Shootout']);
		$EventDB['GoalHistory'] ??= [];
		$EventDB['GoalLastID'] ??= max(array_column($EventDB['GoalHistory'], 'ID') ?: [0]);
		$EventDB['PowerPlayHistory'] ??= [];
		$EventDB['PowerPlayLastID'] ??= max(array_column($EventDB['PowerPlayHistory'], 'ID') ?: [0]);
		return true;
	}
	else {
		if ($ini["PrintConsoleInfo"] == "y") {echo "База старой версии. Загружаем базу по умолчанию!!!!\n";}
		$EventDB = $EventDBDefault;
		return true;
	}
}
//Надо проверить нахрена я это сделал
function WriteDBEvent($EventUID  = false,$EventData  = []) {
	global $ini;
	global $EventSelect;
	global $EventDB;
	if ($EventDB['GameOverTemp'] == 1 && $EventDB['GameOver'] == 1) {
		echo "--------------\n";
		echo "Мероприятие завершено, вносить изменения нельзя!!!\n";
		echo "--------------\n";
		return false;
	}
	$FileName = $EventSelect;
	if ($EventUID) {
		if (array_key_exists($EventUID, $EventDBList) && $EventDBList[$EventUID]['File']) {
			$FileName = $EventDBList[$EventUID]['File'];
		}
	}

	if (!file_exists(__DIR__ . '/DB/Events/' . $FileName . '.json')) {
		echo "Файла с базой мероприятия нет.!!!!\n";
		return false;
	}
	if ($EventDB['GameOverTemp'] == 1 && $EventDB['GameOver'] == 0) {
		echo "Мероприятие завершено!!!\n";
		$EventDB['GameOver'] = 1;
	}
	$DBFile = fopen(__DIR__ . '/DB/Events/' . $FileName . '.json', 'w');
	fwrite($DBFile, json_encode($EventDB, JSON_PRETTY_PRINT|JSON_HEX_APOS|JSON_HEX_QUOT));
	fclose($DBFile);
}
function LeagueForCreation($value) {
	// null — «Все лиги», пустая строка — «Без лиги».
	$league = $value['GameLeague'] ?? null;
	return is_string($league) ? trim($league) : 'ЮХЛ';
}

function DBEvent ($Action = false, $EventUID  = false, $Json = false) {
	global $ini;
	global $EventDBDefault;
	global $EventDBList;
	global $EventDB;
	global $EventSelect;

	if ($Action == 'DeleteEvent') {
		unlink(__DIR__ . '/DB/Events/' . $EventDBList[$Json]['File']. ".json");
		if (!file_exists(__DIR__ . '/DB/Events/' . $EventDBList[$Json]['File']. ".json")) {
			ReadEventsList();
		}
	}
	elseif ($Action == 'CreateEvent') {
		$UniqFileName = uniqid();

		$tempEventDB = $EventDBDefault;
		$tempEventDB['UID'] = $UniqFileName;
		$tempEventDB['EventName'] = "9000.00.00 00:00 Новое мероприятие";
		$tempEventDB['GameLeague'] = LeagueForCreation($Json);
		$tempEventDB['GameDate'] = date('d.m.Y');
		$tempEventDB['GameTime'] = date('H:i');
		$tempEventDB['PlayerLeft']['FullName'] = 'ХК Левые';
		$tempEventDB['PlayerLeft']['Logo'] = 'LOGO_Default_Left';
		$tempEventDB['PlayerRight']['FullName'] = 'ХК Правые';
		$tempEventDB['PlayerRight']['Logo'] = 'LOGO_Default_Right';
		$WriteEventFile = fopen(__DIR__ . '/DB/Events/' . $UniqFileName . '.json', 'w');
		fwrite($WriteEventFile, json_encode($tempEventDB, JSON_PRETTY_PRINT|JSON_HEX_APOS|JSON_HEX_QUOT));
		fclose($WriteEventFile);
		unset($tempEventDB);
		ReadEventsList();
	}
	elseif ($Action == 'SaveEvent') {
		foreach (['GameLeague', 'GameStage'] as $field) {
			$value = $Json['Event'][$field] ?? $EventDBList[$Json['Key']][$field] ?? '';
			$Json['Event'][$field] = is_string($value) ? trim($value) : '';
		}
		//Комментаторы
		//$Json['Event']['Commentators']["1"]['UID'] = "";
		//$Json['Event']['Commentators']["2"]['UID'] = "";
		$tempCommentators = DBCommentators();
		
		foreach ($Json['Event']['Commentators']  as $key => $value) {
			$tempUID  = $value['UID'];
			if ($tempUID != "" && array_key_exists($tempUID, $tempCommentators) && is_array($tempCommentators[$tempUID])) {
				$Json['Event']['Commentators'][$key] = $tempCommentators[$tempUID];
				$Json['Event']['Commentators'][$key]['UID'] = $tempUID;
			}
		}

		//Судейская бригада
		$tempJudges = DBJudges();
		foreach (['JudgeFirst','JudgeSecond','JudgeThird','JudgeFourth']  as $value) {
			$tempUID  = $Json['Event'][$value]['UID'];
			if ($tempUID != "" && array_key_exists($tempUID, $tempJudges) && is_array($tempJudges[$tempUID])) {
				$Json['Event'][$value] = $tempJudges[$tempUID];
				$Json['Event'][$value]['UID'] = $tempUID;
			}
			else {
				$Json['Event'][$value] = [];
				$Json['Event'][$value]['UID'] = "";
			}
		}

		$tempGamePlaceUID = $Json['Event']['GamePlace']['UID'];
		$tempGameNameUID  = $Json['Event']['GameName']['UID'];
		$tempTeamLeftUID  = $Json['Event']['PlayerLeft']['UID'];
		$tempTeamRightUID = $Json['Event']['PlayerRight']['UID'];
		$tempTeamLeft   = ReadDBTeam($tempTeamLeftUID);
		$tempTeamRight  = ReadDBTeam($tempTeamRightUID);
		$GamePlaceArray = DBGamePlace();
		$GameNameArray  = DBGameName();
		if (!is_array($GamePlaceArray[$tempGamePlaceUID])) {
			if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось найти данные1!!!\n";}
			return false;
		}
		if (!is_array($GameNameArray[$tempGameNameUID])) {
			if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось найти данные2!!!\n";}
			return false;
		}
		if (!is_array($tempTeamLeft)) {
			if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось найти данные3!!!\n";}
			return false;
		}
		if (!is_array($tempTeamRight)) {
			if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось найти данные4!!!\n";}
			return false;
		}
		if (!file_exists(__DIR__ . '/DB/Events/' . $EventDBList[$Json['Key']]['File']. ".json")) {
			if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось найти файл базы мероприятий!!!\n";}
			return false;
		}
		//$Json['Event']['EventName'] = date("Y.m.d H:i", strtotime($Json['Event']['GameDate'] . " " . $Json['Event']['GameTime'])) . " " . $tempTeamLeft['FullName'] . " - " . $tempTeamRight['FullName'];
		$Json['Event']['GamePlace'] = $GamePlaceArray[$tempGamePlaceUID];
		$Json['Event']['GamePlace']['UID'] = $tempGamePlaceUID;
		$Json['Event']['GamePlace']['FullName'] = str_replace("\n", "<br>", $GamePlaceArray[$tempGamePlaceUID]["FullName"]);
		$Json['Event']['GamePlace']['FullNameOneLine'] = str_replace("\n", " ", $GamePlaceArray[$tempGamePlaceUID]["FullName"]);
		$Json['Event']['GameName'] = $GameNameArray[$tempGameNameUID];
		$Json['Event']['GameName']['UID'] = $tempGameNameUID;
		if ($Json['ChangeTeamLeft'] == 1) {
			$Json['Event']['PlayerLeft'] = $tempTeamLeft;
			$Json['Event']['PlayerLeft']['UID'] = $tempTeamLeftUID;
		}
		if ($Json['ChangeTeamRight'] == 1) {
			$Json['Event']['PlayerRight'] = $tempTeamRight;
			$Json['Event']['PlayerRight']['UID'] = $tempTeamRightUID;
		}
		
		$WriteEventFile = fopen(__DIR__ . '/DB/Events/' . $EventDBList[$Json['Key']]['File']. ".json", 'w');
		fwrite($WriteEventFile, json_encode($Json['Event'], JSON_PRETTY_PRINT|JSON_HEX_APOS|JSON_HEX_QUOT));
		fclose($WriteEventFile);
		ReadEventsList();
	}
	// Возвращаем текущую базу
	elseif ($Action == 'Current') {
		return $EventDB;
	}
	// По умолчанию поиск:
	// true - найдена
	// false - не найдена
	else {
		if (!$EventUID || $EventUID == "" || $EventUID == 0) {
			return false;
		}
		if (array_key_exists($EventUID, $EventDBList) && $EventDBList[$EventUID]) {
			$FileName = $EventDBList[$EventUID]['File'];
		}
		
		// Проверяем наличие файла
		if (!file_exists(__DIR__ . '/DB/Events/' . $FileName . '.json')) {
			if ($ini["PrintConsoleInfo"] == "y") {echo "1Файла с базой мероприятия нет!!!\n";}
			return false;
		}
		// Читаем файл
		if ($ini["PrintConsoleInfo"] == "y") {echo "2Читаем файл с мероприятием\n";}
		$tempEventDB = json_decode( file_get_contents(__DIR__ . '/DB/Events/' . $FileName . '.json') , true );
		empty($FileName);
		if (!is_array($tempEventDB) || (is_array($tempEventDB) && !array_key_exists('DBVersion',$tempEventDB))) {
			if ($ini["PrintConsoleInfo"] == "y") {echo "Не корректная база. Загружаем базу по умолчанию!!!!\n";}
			return false;
		}
		empty($tempEventDB);
		return true;
	}
	return false;
}
//Функция по работе с командами
function DBTeamsList ($action = false, $Json = false) {
	global $ini;
	$tempTeamsDBList[0] = [
		"Name" => "Мероприятий нет",
		"Desc" => "",
		"File" => null
	];
	// Проверяем существование файла.
	if (!file_exists(__DIR__ . '/' . $ini['DB_TEAMS_LIST'])) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось прочитать файл cо списком команд.\n";}
		return $tempTeamsDBList;
	}
	// Обрабатываем файл cо списком судей.
	$tempTeamsDBList = json_decode( file_get_contents(__DIR__ . '/' . $ini['DB_TEAMS_LIST']) , true );
	if (!is_array($tempTeamsDBList)) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось понять базу со списком команд!!!\n";}
		return [
			0 => [
				"Name" => "Мероприятий нет",
				"Desc" => "",
				"File" => null
			]
		];
	}

	if ($action == 'CreateTeamList') {
		$UniqFileName = uniqid();
		$league = LeagueForCreation($Json);
		$tempTeamsDBList[base64_encode(random_bytes(8))] = [
			"Name" => "0 Новая команда",
			"GameLeague" => $league,
			"Desc" => "",
			"File" => $UniqFileName
		];
		$tempTeamDB = [];
		$tempTeamDB['ShortName'] = "";
		$tempTeamDB['FullName']  = "0 Новая команда";
		$tempTeamDB['GameLeague'] = $league;
		$tempTeamDB['Desc']      = "";
		$tempTeamDB['Logo']      = "LOGO_DEFAULT";
		$tempTeamDB['Place']     = "";
		$tempTeamDB['Boss']      = "";
		$tempTeamDB['Trainer']   = "";
		$tempTeamDB['Administrator'] = "";
		$tempTeamDB['MiddleLet'] = "";
		$tempTeamDB['Players']   = [];
		$WriteTeamFile = fopen(__DIR__ . '/DB/Teams/' . $UniqFileName . '.json', 'w');
		fwrite($WriteTeamFile, json_encode($tempTeamDB, JSON_PRETTY_PRINT|JSON_HEX_APOS|JSON_HEX_QUOT));
		fclose($WriteTeamFile);
		unset($tempTeamDB);
		unset($UniqFileName);
		$WriteFile = fopen(__DIR__ . '/' . $ini['DB_TEAMS_LIST'], 'w');
		fwrite($WriteFile, json_encode($tempTeamsDBList, JSON_PRETTY_PRINT|JSON_HEX_APOS|JSON_HEX_QUOT));
		fclose($WriteFile);
	}
	elseif ($action == 'DeleteTeamList') {
		unlink(__DIR__ . '/DB/Teams/' . $tempTeamsDBList[$Json]['File']. ".json");
		if (!file_exists(__DIR__ . '/DB/Teams/' . $tempTeamsDBList[$Json]['File']. ".json")) {
			unset($tempTeamsDBList[$Json]);
		}
	}
	elseif ($action == 'SaveTeamList') {
		$league = $Json['Team']['GameLeague'] ?? $tempTeamsDBList[$Json['Key']]['GameLeague'] ?? '';
		$Json['Team']['GameLeague'] = is_string($league) ? trim($league) : '';
		$tempTeamsDBList[$Json['Key']]['GameLeague'] = $Json['Team']['GameLeague'];
		$tempTeamsDBList[$Json['Key']]["Name"] = $Json['Team']['FullName'];
		$tempTeamsDBList[$Json['Key']]["Desc"] = $Json['Team']['Desc'];
		if (file_exists(__DIR__ . '/DB/Teams/' . $tempTeamsDBList[$Json['Key']]['File']. ".json")) {
			$WriteEventFile = fopen(__DIR__ . '/DB/Teams/' . $tempTeamsDBList[$Json['Key']]['File']. ".json", 'w');
			fwrite($WriteEventFile, json_encode($Json['Team'], JSON_PRETTY_PRINT|JSON_HEX_APOS|JSON_HEX_QUOT));
			fclose($WriteEventFile);
		}
		else {
			if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось найти файл базы команд!!!\n";}
		}
	}
	if ($action != false) {
		$WriteFile = fopen(__DIR__ . '/' . $ini['DB_TEAMS_LIST'], 'w');
		fwrite($WriteFile, json_encode($tempTeamsDBList, JSON_PRETTY_PRINT|JSON_HEX_APOS|JSON_HEX_QUOT));
		fclose($WriteFile);
	}

	// Сортировка
	$arraySort = [];
	foreach ($tempTeamsDBList as $key => $row) {
		$tempTeamsDBList[$key]['GameLeague'] ??= '';
		$arraySort[$key] = $row['Name'];
	}
	array_multisort($arraySort, SORT_ASC, $tempTeamsDBList);
	$arraySort = null;
	unset($arraySort);
	return $tempTeamsDBList;
}
function ReadDBTeam($TeamUID  = false) {
	global $ini;
	$FileName = "Empty";
	if ($TeamUID) {
		$tempDBTeamsList = DBTeamsList();
		if (array_key_exists($TeamUID, $tempDBTeamsList) && $tempDBTeamsList[$TeamUID]) {
			$FileName = $tempDBTeamsList[$TeamUID]['File'];
			// Обрабатываем базу данных
			if (file_exists(__DIR__ . '/DB/Teams/' . $FileName . '.json')) {
				$tempTeamDB = json_decode( file_get_contents(__DIR__ . '/DB/Teams/' . $FileName . '.json') , true );
				if ($ini["PrintConsoleInfo"] == "y") {echo "Читаем базу \n";}
				if (is_array($tempTeamDB)) {
					$tempTeamDB['Key'] = $TeamUID;
					$tempTeamDB['GameLeague'] ??= $tempDBTeamsList[$TeamUID]['GameLeague'];
					return $tempTeamDB;
				}
				else {
					if ($ini["PrintConsoleInfo"] == "y") {echo "Ошибка2!!!!\n";}
					return false;
				}
			}
			else {
				if ($ini["PrintConsoleInfo"] == "y") {echo "Файла с базой команд нет.!!!!\n";}
				return false;
			}
		}
		unset($tempDBTeamsList);
	}
	else {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Файла с базой команд нет.!!!!\n";}
		return false;
	}
	
}
function DBGameName ($action = false, $Json = false) {
	global $ini;
	// Проверяем существование файла.
	if (!file_exists(__DIR__ . '/' . $ini['DB_GAME_NAME_LOCAL'])) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось прочитать файл c названием матчей.\n";}
		return $DBDefaultArrayGameName;
	}
	// Обрабатываем файл cо списком .
	$tempGameNameArray = json_decode( file_get_contents(__DIR__ . '/' . $ini['DB_GAME_NAME_LOCAL']) , true );
	if (!is_array($tempGameNameArray)) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось понять базу с названием матчей!!!\n";}
		return $DBDefaultArrayNamePlace;
	}

	if ($action == 'CreateGameName') {
		$tempGameNameArray[base64_encode(random_bytes(8))] = [
			'ShortName' => time() . 'Новая запись',
			'FullName' => 'Новая запись',
			'Desc' => 'Новая запись'
		];
	}
	else if ($action == 'DeleteGameName') {
		unset($tempGameNameArray[$Json]);
	}
	else if ($action == 'SaveGameName') {
		$tempGameNameArray[$Json['Key']] = [
			"ShortName" => $Json['ShortName'],
			"FullName"  => $Json['FullName'],
			"Desc"      => $Json['Desc']
		];
	}

	if ($action != false) {
		$WriteFile = fopen(__DIR__ . '/' . $ini['DB_GAME_NAME_LOCAL'], 'w');
		fwrite($WriteFile, json_encode($tempGameNameArray, JSON_PRETTY_PRINT|JSON_HEX_APOS|JSON_HEX_QUOT));
		fclose($WriteFile);
	}

	// Сортировка
	$arraySort = [];
	foreach ($tempGameNameArray as $key => $row) {
		$arraySort[$key] = $row['ShortName'];
	}
	array_multisort($arraySort, SORT_ASC, $tempGameNameArray);
	$arraySort = null;
	unset($arraySort);

	return $tempGameNameArray;
}
function DBGamePlace ($action = false, $Json = false) {
	global $ini;
	// Проверяем существование файла.
	if (!file_exists(__DIR__ . '/' . $ini['DB_GAME_PLACE_LOCAL'])) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось прочитать файл c местами проведения хоккейных матчей.\n";}
		return $DBDefaultArrayGamePlace;
	}
	// Обрабатываем файл cо списком судей.
	$tempGamePlaceArray = json_decode( file_get_contents(__DIR__ . '/' . $ini['DB_GAME_PLACE_LOCAL']) , true );
	if (!is_array($tempGamePlaceArray)) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось понять базу с местами проведения хоккейных матчей!!!\n";}
		return $DBDefaultArrayGamePlace;
	}

	if ($action == 'CreateGamePlace') {
		$tempGamePlaceArray[base64_encode(random_bytes(8))] = [
			'ShortName' => time() . 'Новая запись',
			'FullName' => 'Новая запись',
			'Place' => '',
			'Desc' => 'Новая запись',
			'Logo' => 'Default.png'
		];
	}
	else if ($action == 'DeleteGamePlace') {
		unset($tempGamePlaceArray[$Json]);
	}
	else if ($action == 'SaveGamePlace') {
		$tempGamePlaceArray[$Json['Key']] = [
			"ShortName" => $Json['ShortName'],
			"FullName"  => $Json['FullName'],
			"Place"     => $Json['Place'],
			"Desc"      => $Json['Desc'],
			"Logo"      => $Json['Logo']
		];
	}
	if ($action != false) {
		$WriteFile = fopen(__DIR__ . '/' . $ini['DB_GAME_PLACE_LOCAL'], 'w');
		fwrite($WriteFile, json_encode($tempGamePlaceArray, JSON_PRETTY_PRINT|JSON_HEX_APOS|JSON_HEX_QUOT));
		fclose($WriteFile);
	}
	// Сортировка
	$arraySort = [];
	foreach ($tempGamePlaceArray as $key => $row) {
		$arraySort[$key] = $row['ShortName'];
	}
	array_multisort($arraySort, SORT_ASC, $tempGamePlaceArray);
	$arraySort = null;
	unset($arraySort);

	return $tempGamePlaceArray;
}
function DBJudges ($action = false, $Json = false) {
	global $ini;
	// Проверяем существование файла.
	if (!file_exists(__DIR__ . '/' . $ini['DB_JUDGES'])) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось прочитать файл cо списком судей.\n";}
		return $DBDefaultArrayJudge;
	}
	// Обрабатываем файл cо списком судей.
	$tempJudgesArray = json_decode( file_get_contents(__DIR__ . '/' . $ini['DB_JUDGES']) , true );
	if (!is_array($tempJudgesArray)) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось понять базу со списком судей!!!\n";}
		return $DBDefaultArrayJudge;
	}
	if ($action == 'CreateJudge') {
		$tempJudgesArray[base64_encode(random_bytes(8))] = [
			"Number"    => 0,
			"ShortName" => time() . " Новый судья",
			"FullName"  => "",
			'Photo'     => "PHOTO_JUDGE_DEFAULT",
			"Desc"      => ""
		];
	}
	elseif ($action == 'DeleteJudge') {
		unset($tempJudgesArray[$Json]);
	}
	elseif ($action == 'SaveJudge') {
		$tempJudgesArray[$Json['Key']] = [
			"ShortName" => $Json['ShortName'],
			"FullName"  => $Json['FullName'],
			"Number"    => $Json['Number'],
			"Photo"     => $Json['Photo'],
			"Desc"      => $Json['Desc']
		];
	}
	if ($action != false) {
		$WriteFile = fopen(__DIR__ . '/' . $ini['DB_JUDGES'], 'w');
		fwrite($WriteFile, json_encode($tempJudgesArray, JSON_PRETTY_PRINT|JSON_HEX_APOS|JSON_HEX_QUOT));
		fclose($WriteFile);
	}
	// Сортировка
	$arraySort = [];
	foreach ($tempJudgesArray as $key => $row) {
		$arraySort[$key] = $row['ShortName'];
	}
	array_multisort($arraySort, SORT_ASC, $tempJudgesArray);
	$arraySort = null;
	unset($arraySort);

	return $tempJudgesArray;
}
function DBCommentators ($action = false, $Json = false) {
	global $ini;
	// Проверяем существование файла.
	if (!file_exists(__DIR__ . '/' . $ini['DB_COMMENTATORS'])) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось прочитать файл cо списком комментаторов.\n";}
		return $DBDefaultArrayCommentator;
	}
	// Обрабатываем файл cо списком комментаторов.
	$tempCommentatorsArray = json_decode( file_get_contents(__DIR__ . '/' . $ini['DB_COMMENTATORS']) , true );
	if (!is_array($tempCommentatorsArray)) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось понять базу со списком комментаторов!!!\n";}
		return $DBDefaultArrayCommentator;
	}
	if ($action == 'CreateCommentator') {
		$tempCommentatorsArray[base64_encode(random_bytes(8))] = [
			"ShortName" => time() . " Новый комментатор",
			"FullName"  => "",
			'Photo'     => "PHOTO_JUDGE_DEFAULT",
			"Desc"      => ""
		];
	}
	elseif ($action == 'DeleteCommentator') {
		unset($tempCommentatorsArray[$Json]);
	}
	elseif ($action == 'SaveCommentator') {
		$tempCommentatorsArray[$Json['Key']] = [
			"ShortName" => $Json['ShortName'],
			"FullName"  => $Json['FullName'],
			"Photo"     => $Json['Photo'],
			"Desc"      => $Json['Desc']
		];
	}
	if ($action != false) {
		$WriteFile = fopen(__DIR__ . '/' . $ini['DB_COMMENTATORS'], 'w');
		fwrite($WriteFile, json_encode($tempCommentatorsArray, JSON_PRETTY_PRINT|JSON_HEX_APOS|JSON_HEX_QUOT));
		fclose($WriteFile);
	}

	// Сортировка
	$arraySort = [];
	foreach ($tempCommentatorsArray as $key => $row) {
		$arraySort[$key] = $row['ShortName'];
	}
	array_multisort($arraySort, SORT_ASC, $tempCommentatorsArray);
	$arraySort = null;
	unset($arraySort);

	return $tempCommentatorsArray;
}
function DBEventsList1 ($action = false, $Json = false) {
	global $ini;
	global $EventDBDefault;
	global $EventDBList;
	$tempEventDBList[0] = [
		"Name" => "Мероприятий нет",
		"File" => null,
		"GameOver" => 0
	];
	$filesList = array_diff(scandir(__DIR__ . '/DB/Events/'), array('.', '..'));
	// Количество созданных мероприятий
	if (count($filesList) < 1) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Нет мероприятий!!!\n";}
		return $EventDBList;
	}

	//Читаем локальный файл cо списком мероприятий
	if ($ini["PrintConsoleInfo"] == "y") {echo "Читаем директорию с файлами мероприятий\n";}
	foreach ($filesList as $item) {
		// Обрабатываем локальный конфигурационный файл c названием игр.
		/*if (!file_exists(__DIR__ . '/' . $ini['DB_EVENTS_LIST'])) {
			if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось найти локальный файл со списком мероприятий!!!\n";}
			return $tempEventDBList;
		}*/
		
		$tempEventDBListItem = json_decode( file_get_contents(__DIR__ . '/DB/Events/' . $item) , true );
		if (json_last_error() === JSON_ERROR_NONE && !is_array($tempEventDBListItem)) {
			//var_dump("Empty Name");
		}
		else {
			if (array_key_exists("EventName", $tempEventDBListItem)) {
				$EventDBList[$tempEventDBListItem['UID']] = [
					"Name" => $tempEventDBListItem['EventName'],
					"UID" => $tempEventDBListItem['UID'],
					"GameOver" => array_key_exists("GameOver", $tempEventDBListItem) ? $tempEventDBListItem['GameOver'] : 0,
					"File" => preg_replace('/\.json$/', '', $item)
				];
			}
		}
	}
	
	if (!is_array($tempEventDBList)) {
		if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось создать локальный файл со списком мероприятий!!!\n";}
		return $tempEventDBList;
	}

	if ($action == 'DeleteEventList') {
		unlink(__DIR__ . '/DB/Events/' . $tempEventDBList[$Json]['File']. ".json");
		if (!file_exists(__DIR__ . '/DB/Events/' . $tempEventDBList[$Json]['File']. ".json")) {
			unset($tempEventDBList[$Json]);
		}
	}
	elseif ($action == 'CreateEventList') {
		$UniqFileName = uniqid();
		$tempEventDBList[base64_encode(random_bytes(8))] = [
			"Name" => "9000.00.00 00:00 Новое мероприятие",
			"File" => $UniqFileName
		];
		$tempEventDB = $EventDBDefault;
		$tempEventDB['GameDate'] = date('d.m.Y');
		$tempEventDB['GameTime'] = date('H:i');
		$tempEventDB['PlayerLeft']['FullName'] = 'ХК Левые';
		$tempEventDB['PlayerLeft']['Logo'] = 'LOGO_Default_Left';
		$tempEventDB['PlayerRight']['FullName'] = 'ХК Правые';
		$tempEventDB['PlayerRight']['Logo'] = 'LOGO_Default_Right';
		$WriteEventFile = fopen(__DIR__ . '/DB/Events/' . $UniqFileName . '.json', 'w');
		fwrite($WriteEventFile, json_encode($tempEventDB, JSON_PRETTY_PRINT|JSON_HEX_APOS|JSON_HEX_QUOT));
		fclose($WriteEventFile);
		unset($tempEventDB);
	}
	elseif ($action == 'SaveEventList') {
		//Комментаторы
		$Json['Event']['Commentator1']['UID'] = "";
		$Json['Event']['Commentator2']['UID'] = "";
		/*$tempCommentators = DBCommentators();
		foreach (['Commentator1','Commentator2']  as $value) {
			$tempUID  = $Json['Event'][$value]['UID'];
			if ($tempUID != "" && array_key_exists($tempUID, $tempCommentators) && is_array($tempCommentators[$tempUID])) {
				$Json['Event'][$value] = $tempCommentators[$tempUID];
				$Json['Event'][$value]['UID'] = $tempUID;
			}
			else {
				$Json['Event'][$value] = [];
				$Json['Event'][$value]['UID'] = "";
			}
		}*/

		//Судейская бригада
		$tempJudges = DBJudges();
		foreach (['JudgeFirst','JudgeSecond','JudgeThird','JudgeFourth']  as $value) {
			$tempUID  = $Json['Event'][$value]['UID'];
			if ($tempUID != "" && array_key_exists($tempUID, $tempJudges) && is_array($tempJudges[$tempUID])) {
				$Json['Event'][$value] = $tempJudges[$tempUID];
				$Json['Event'][$value]['UID'] = $tempUID;
			}
			else {
				$Json['Event'][$value] = [];
				$Json['Event'][$value]['UID'] = "";
			}
		}

		$tempGamePlaceUID = $Json['Event']['GamePlace']['UID'];
		$tempGameNameUID  = $Json['Event']['GameName']['UID'];
		$tempTeamLeftUID  = $Json['Event']['PlayerLeft']['UID'];
		$tempTeamRightUID = $Json['Event']['PlayerRight']['UID'];
		$tempTeamLeft   = ReadDBTeam($tempTeamLeftUID);
		$tempTeamRight  = ReadDBTeam($tempTeamRightUID);
		$GamePlaceArray = DBGamePlace();
		$GameNameArray  = DBGameName();
		if (is_array($GamePlaceArray[$tempGamePlaceUID]) && 
			is_array($GameNameArray[$tempGameNameUID]) && 
			is_array($tempTeamLeft) && 
			is_array($tempTeamRight)
		) {
			$tempEventDBList[$Json['Key']]["Name"] = date("Y.m.d H:i", strtotime($Json['Event']['GameDate'] . " " . $Json['Event']['GameTime'])) . " " . $tempTeamLeft['FullName'] . " - " . $tempTeamRight['FullName'];
			if (file_exists(__DIR__ . '/DB/Events/' . $tempEventDBList[$Json['Key']]['File']. ".json")) {
				$Json['Event']['GamePlace'] = $GamePlaceArray[$tempGamePlaceUID];
				$Json['Event']['GamePlace']['UID'] = $tempGamePlaceUID;
				$Json['Event']['GamePlace']['FullName'] = str_replace("\n", "<br>", $GamePlaceArray[$tempGamePlaceUID]["FullName"]);
				$Json['Event']['GamePlace']['FullNameOneLine'] = str_replace("\n", " ", $GamePlaceArray[$tempGamePlaceUID]["FullName"]);
				$Json['Event']['GameName'] = $GameNameArray[$tempGameNameUID];
				$Json['Event']['GameName']['UID'] = $tempGameNameUID;
				if ($Json['ChangeTeamLeft'] == 1) {
					$Json['Event']['PlayerLeft'] = $tempTeamLeft;
					$Json['Event']['PlayerLeft']['UID'] = $tempTeamLeftUID;
				}
				if ($Json['ChangeTeamRight'] == 1) {
					$Json['Event']['PlayerRight'] = $tempTeamRight;
					$Json['Event']['PlayerRight']['UID'] = $tempTeamRightUID;
				}
				
				$WriteEventFile = fopen(__DIR__ . '/DB/Events/' . $tempEventDBList[$Json['Key']]['File']. ".json", 'w');
				fwrite($WriteEventFile, json_encode($Json['Event'], JSON_PRETTY_PRINT|JSON_HEX_APOS|JSON_HEX_QUOT));
				fclose($WriteEventFile);
			}
			else {
				if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось найти файл базы мероприятий!!!\n";}
			}
		}
		else {
			if ($ini["PrintConsoleInfo"] == "y") {echo "Не удалось найти данные!!!\n";}
		}
	}
	/*if ($action != false) {
		$WriteFile = fopen(__DIR__ . '/' . $ini['DB_EVENTS_LIST'], 'w');
		fwrite($WriteFile, json_encode($tempEventDBList, JSON_PRETTY_PRINT|JSON_HEX_APOS|JSON_HEX_QUOT));
		fclose($WriteFile);
	}*/

	$arraySort = [];
	foreach ($tempEventDBList as $key => $row) {
		$arraySort[$key] = $row['Name'];
	}
	array_multisort($arraySort, SORT_DESC, $tempEventDBList);
	$arraySort = null;
	unset($arraySort);
	return $tempEventDBList;
}
function ReadLogo ($dir) {
	$Return = ['LOGO_DEFAULT'];
	$files = array_diff(scandir(__DIR__ . '/' . $dir), array('.', '..'));
	foreach ($files as $file) {
		$parts=explode(".", $file);
		if ($parts[count($parts)-1] == 'png') {
			$Return[] = $parts[count($parts)-2];
		}
	}
	return $Return;
}
function ReadPhotoPlayers ($dir) {
	$Return = ['PHOTO_DEFAULT'];
	$files = array_diff(scandir(__DIR__ . '/' . $dir), array('.', '..'));
	foreach ($files as $file) {
		$parts=explode(".", $file);
		if ($parts[count($parts)-1] == 'png') {
			$Return[] = $parts[count($parts)-2];
		}
	}
	return $Return;
}
function UpdatePPL() {
	UpdateHistoryVariables('PowerPlayHistory', 'PPL');
}

function UpdateHistoryVariables($history, $prefix) {
	global $ini, $EventDB;
	$fp = stream_socket_client($ini['COMPANION_ADDRESS']);
	if (!$fp) return;
	$recent = array_reverse(array_slice($EventDB[$history] ?? [], -10));
	for ($i = 1; $i <= 10; $i++) {
		$item = $recent[$i - 1] ?? null;
		$id = $item['ID'] ?? '';
		$text = '';
		if ($item) {
			$text = $history === 'GoalHistory'
				? sprintf('%s\n%s', $item['Team'], $item['Num'] ?? '?')
				: sprintf('%d\n%02d:%02d', $item['Num'], $item['Min'], $item['Sec']);
		}
		fwrite($fp, "CUSTOM-VARIABLE {$prefix}{$i}_ID SET-VALUE $id\n");
		fwrite($fp, "CUSTOM-VARIABLE {$prefix}{$i}_TEXT SET-VALUE $text\n");
	}
	fclose($fp);
}

function RecordPowerPlay($team, $player) {
	global $EventDB;
	$history = &$EventDB['PowerPlayHistory'];
	$id = ++$EventDB['PowerPlayLastID'];
	$history[] = [
		'ID' => $id, 'Team' => $team, 'Num' => (int)$player['Num'],
		'Period' => $EventDB['Period'], 'GameMin' => $EventDB['Timer']['Min'],
		'GameSec' => $EventDB['Timer']['Sec'], 'Min' => $player['Min'], 'Sec' => $player['Sec']
	];
	UpdatePPL();
}

function UpdatePowerPlayHistory($previous) {
	global $EventDB;
	$before = $after = 0;
	foreach (['Left', 'Right'] as $team) {
		// Контроллер может переместить игрока из второй строки в первую.
		$numbers = [(int)$previous[$team]['Line1']['Num'], (int)$previous[$team]['Line2']['Num']];
		$before += count(array_filter($numbers));
		foreach (['Line1', 'Line2'] as $line) {
			$player = $EventDB['PowerPlay'][$team][$line];
			$num = (int)$player['Num'];
			if (!$num) continue;
			$after++;
			$index = array_search($num, $numbers, true);
			if ($index !== false) {
				unset($numbers[$index]);
				continue;
			}
			RecordPowerPlay($team, $player);
			SchedulerEvent('PowerPlayAdd');
		}
	}
	if ($before && !$after) SchedulerEvent('PowerPlayEnd');
}

function NewGoalEntry($team) {
	global $EventDB;
	return [
		'ID' => ++$EventDB['GoalLastID'], 'Team' => $team, 'Num' => null,
		'Assists' => [], 'Score' => null, 'Period' => $EventDB['Period'],
		'GameMin' => $EventDB['Timer']['Min'], 'GameSec' => $EventDB['Timer']['Sec']
	];
}

function SaveGoalDetails($team, $value, $editing, $players) {
	global $EventDB;
	$history = &$EventDB['GoalHistory'];
	if ($editing) {
		$index = array_search($value['ID'] ?? null, array_column($history, 'ID'), true);
		if ($index === false || $history[$index]['Team'] !== $team) return 'Гол не найден. Проверьте историю.';
	}
	$assists = $value['Assists'] ?? [];
	if (!is_array($assists) || count($assists) > 2) return 'Укажите не более двух ассистентов.';
	$used = [$value['Num']];
	foreach ($assists as $num) {
		if (!is_int($num) || $num < 1 || $num >= 999 || !in_array($num, array_column($players, 'Key'))) {
			return 'Выберите ассистентов из состава команды.';
		}
		if (in_array($num, $used, true)) return 'Автор гола и ассистенты должны быть разными игроками.';
		$used[] = $num;
	}
	$details = ['Num' => $value['Num'], 'Assists' => array_values($assists)];
	if (array_key_exists('Strength', $value)) {
		if (!in_array($value['Strength'], ['', 'ES', 'PP', 'SH'], true)) return 'Проверьте численный состав.';
		$details['Strength'] = $value['Strength'];
	}
	// Старые панели отправляют при ручном добавлении только номер игрока.
	if ($editing || isset($value['GameMin']) || isset($value['GameSec']) || isset($value['Score'])) {
		$min = $value['GameMin'] ?? null;
		$sec = $value['GameSec'] ?? null;
		if (!is_int($min) || $min < 0 || $min > 99 || !is_int($sec) || $sec < 0 || $sec > 59) {
			return 'Укажите игровое время в формате ММ:СС.';
		}
		foreach (['Left', 'Right'] as $side) {
			$count = $value['Score'][$side] ?? null;
			if (!is_int($count) || $count < 0 || $count > 99) return 'Укажите счёт обеих команд от 0 до 99.';
			$details['Score'][$side] = $count;
		}
		$details['GameMin'] = $min;
		$details['GameSec'] = $sec;
	}
	if ($editing) {
		$history[$index] = array_replace($history[$index], $details);
	} else {
		$history[] = array_replace(NewGoalEntry($team), $details);
	}
	UpdateHistoryVariables('GoalHistory', 'GOAL');
	return null;
}

function EditPlayerHistory($history, $action, $team, $value, $eventUID) {
	global $EventDB;
	if (empty($EventDB['UID']) || $eventUID !== $EventDB['UID']) return 'Проверьте выбранный матч.';
	if ($history === 'GoalHistory' && !empty($EventDB['GameOverTemp']) && !empty($EventDB['GameOver'])) {
		return 'Матч завершён. Историю голов нельзя изменить.';
	}
	if ($action === 'Delete'.$history) {
		$index = array_search($value, array_column($EventDB[$history], 'ID'), true);
		if ($index === false) return 'Запись уже удалена или не найдена.';
		array_splice($EventDB[$history], $index, 1);
		UpdateHistoryVariables($history, $history === 'GoalHistory' ? 'GOAL' : 'PPL');
		return null;
	}
	$num = $value['Num'] ?? null;
	if (!in_array($team, ['Left', 'Right'], true) || !is_int($num) || $num < 1) {
		return 'Выберите команду и игрока.';
	}
	$players = $EventDB['Player'.$team]['Players'] ?? [];
	if ($num >= 999 || !in_array($num, array_column($players, 'Key'))) {
		return 'Игрока нет в составе команды.';
	}
	if ($history === 'GoalHistory') {
		return SaveGoalDetails($team, $value, $action === 'EditGoalHistory', $players);
	}
	$min = $value['Min'] ?? null;
	$sec = $value['Sec'] ?? null;
	if (!is_int($min) || !is_int($sec) || $min < 0 || $min > 99 || $sec < 0 || $sec > 59 || !$min && !$sec) {
		return 'Укажите длительность штрафа от 00:01 до 99:59.';
	}
	RecordPowerPlay($team, $value);
	return null;
}

function EditCurrentEvent($Action = 'None', $Input = []) {
	global $ini;
	global $EventDB;
	global $TriggerDB;
	if ($Action == 'PowerPlay') {
		// Неполный пакет не должен снимать удаления или повторно добавлять их.
		foreach (['Left', 'Right'] as $team) {
			foreach (['Line1', 'Line2'] as $line) {
				$row = $Input['Count'][$team][$line] ?? null;
				foreach (['Num', 'Min', 'Sec'] as $key) {
					$value = $row[$key] ?? null;
					if (!(is_int($value) && $value >= 0) && !(is_string($value) && ctype_digit($value))) return;
				}
			}
		}
		$previous = $EventDB['PowerPlay'];
		$UpdatePowerPlay = 0;
		foreach(['Left','Right'] as $Position) {
			foreach(['Line1','Line2'] as $DeleteLine) {
				$InputNum = (int)$Input['Count'][$Position][$DeleteLine]['Num'];
				$InputMin = (int)$Input['Count'][$Position][$DeleteLine]['Min'];
				$InputSec = (int)$Input['Count'][$Position][$DeleteLine]['Sec'];
				$CurrentNum = (int)$EventDB['PowerPlay'][$Position][$DeleteLine]['Num'];
				$CurrentMin = (int)$EventDB['PowerPlay'][$Position][$DeleteLine]['Min'];
				$CurrentSec = (int)$EventDB['PowerPlay'][$Position][$DeleteLine]['Sec'];
				$UpdateBit = 0;
				// Добавляем информацию об удаленном игроке
				if ($InputNum > 0 && $CurrentNum == 0) {
					if ($ini["PrintConsoleInfo"] == "y") {
						echo "[Add PowerPlay " . $DeleteLine . "] => num: " . $InputNum . " min:" . $InputMin . " Sec:"  . $InputSec . "\n";
					}
					$UpdateBit = 1;
				}
				// Удаляем информацию об удаленном игроке
				elseif ($InputNum == 0 && $CurrentNum != 0) {
					if ($ini["PrintConsoleInfo"] == "y") {
						echo "[Remove PowerPlay " . $DeleteLine . "] => num: " . $InputNum . " min:" . $InputMin . " Sec:"  . $InputSec . "\n";
					}
					$UpdateBit = 2;
				}
				// Обновляем информацию об удаленном игроке
				elseif ($CurrentMin != $InputMin || $CurrentSec != $InputSec || $CurrentNum != $InputNum) {
					if ($ini["PrintConsoleInfo"] == "y") {
						echo "[Update PowerPlay " . $DeleteLine . "] => num: " . $InputNum . " min:" . $InputMin . " Sec:"  . $InputSec . "\n";
					}
					$UpdateBit = 3;
				}
				if ($UpdateBit === 1 || $UpdateBit == 3) {
					$EventDB['PowerPlay'][$Position][$DeleteLine] = [
						'Upd' => $UpdateBit,
						'Num' => $InputNum,
						'Min' => $InputMin,
						'Sec' => $InputSec
					];
					$UpdatePowerPlay++;
				}
				if ($UpdateBit === 2) {
					$EventDB['PowerPlay'][$Position][$DeleteLine] = [
						'Upd' => 0,
						'Num' => 0,
						'Min' => 0,
						'Sec' => 0
					];
					$UpdatePowerPlay++;
				}
			}
			
		}
		
		if ($UpdatePowerPlay > 0) {
			foreach(['Left','Right'] as $Position) {
				$Min = 0;
				$Sec = 0;
				$Count = 0;
				foreach(['Line1','Line2'] as $DeleteLine) {
					if ($EventDB['PowerPlay'][$Position][$DeleteLine]['Num'] > 0) {
						if ($Min < $EventDB['PowerPlay'][$Position][$DeleteLine]['Min']) {
							$Min = $EventDB['PowerPlay'][$Position][$DeleteLine]['Min'];
							$Sec = $EventDB['PowerPlay'][$Position][$DeleteLine]['Sec'];
						}
						if ($Min == $EventDB['PowerPlay'][$Position][$DeleteLine]['Min']) {
							if ($Sec <= $EventDB['PowerPlay'][$Position][$DeleteLine]['Sec']) {
								$Sec = $EventDB['PowerPlay'][$Position][$DeleteLine]['Sec'];
							}						
						}

						$Count++;
					}
				}
				$EventDB['PowerPlay'][$Position]['Min'] = $Min;
				$EventDB['PowerPlay'][$Position]['Sec'] = $Sec;
				$EventDB['PowerPlay'][$Position]['Count'] = $Count;

				if ($DeleteLine == 'Line2' && $EventDB['PowerPlay'][$Position]['Count'] > 0 && $ini["PrintConsoleInfo"] == "y") {
					echo "[Update PowerPlay " . $Position . "] => min:" . $EventDB['PowerPlay'][$Position]['Min'] . " Sec:"  . $EventDB['PowerPlay'][$Position]['Sec'] . "\n";
				}
			}
			$Position = NULL;
			$Min = 0;
			$Sec = 0;
			$Pos = 'Both';
			if ($EventDB['PowerPlay']['Left']['Min'] < $EventDB['PowerPlay']['Right']['Min']) {
				$Min = $EventDB['PowerPlay']['Right']['Min'];
				$Sec = $EventDB['PowerPlay']['Right']['Sec'];
				$Pos = 'Right';
			}
			elseif ($EventDB['PowerPlay']['Left']['Min'] == $EventDB['PowerPlay']['Right']['Min']) {
				if ($EventDB['PowerPlay']['Left']['Sec'] < $EventDB['PowerPlay']['Right']['Sec']) {
					$Min = $EventDB['PowerPlay']['Right']['Min'];
					$Sec = $EventDB['PowerPlay']['Right']['Sec'];
					$Pos = 'Right';
				}
				elseif ($EventDB['PowerPlay']['Left']['Sec'] > $EventDB['PowerPlay']['Right']['Sec']) {
					$Min = $EventDB['PowerPlay']['Left']['Min'];
					$Sec = $EventDB['PowerPlay']['Left']['Sec'];
					$Pos = 'Left';
				}
				else {
					$Min = $EventDB['PowerPlay']['Left']['Min'];
					$Sec = $EventDB['PowerPlay']['Left']['Sec'];
					$Pos = 'Both';
				}
			}
			else {
				$Min = $EventDB['PowerPlay']['Left']['Min'];
				$Sec = $EventDB['PowerPlay']['Left']['Sec'];
				$Pos = 'Left';
				
			}

			$EventDB['PowerPlay']['OneLine']['Position'] = $Pos;

			if ($EventDB['PowerPlay']['OneLine']['Min'] == 0 && $EventDB['PowerPlay']['OneLine']['Sec'] == 0 && ($Min > 0 || $Sec > 0)) {
				$EventDB['PowerPlay']['OneLine']['Min'] = $Min;
				$EventDB['PowerPlay']['OneLine']['Sec'] = $Sec;
				$EventDB['PowerPlay']['OneLine']['Upd'] = 1;
				if ($ini["PrintConsoleInfo"] == "y") {
					echo "[Add PowerPlay OneLine ] => min:" . $Min . " Sec:"  . $Sec . " Pos:" . $Pos . "\n";
				}
			}
			elseif (($EventDB['PowerPlay']['OneLine']['Min'] > 0 || $EventDB['PowerPlay']['OneLine']['Sec'] > 0) && $Min == 0 && $Sec == 0) {
				$EventDB['PowerPlay']['OneLine']['Min'] = $Min;
				$EventDB['PowerPlay']['OneLine']['Sec'] = $Sec;
				$EventDB['PowerPlay']['OneLine']['Upd'] = 2;
				if ($ini["PrintConsoleInfo"] == "y") {
					echo "[Delete PowerPlay OneLine ] => min:" . $Min . " Sec:"  . $Sec . " Pos:" . $Pos . "\n";
				}
			}
			elseif ($EventDB['PowerPlay']['OneLine']['Min'] != $Min || $EventDB['PowerPlay']['OneLine']['Sec'] != $Sec) {
				$EventDB['PowerPlay']['OneLine']['Min'] = $Min;
				$EventDB['PowerPlay']['OneLine']['Sec'] = $Sec;
				$EventDB['PowerPlay']['OneLine']['Upd'] = 3;
				if ($ini["PrintConsoleInfo"] == "y") {
					echo "[Update PowerPlay OneLine ] => min:" . $Min . " Sec:"  . $Sec . " Pos:" . $Pos . "\n";
				}
			}
			UpdatePowerPlayHistory($previous);
			return 1;
		}
	}
	else if ($Action == 'Type') {
		// Флаги таймеров:
		// 1 - игра
		// 2 - перерыв
		// 3 - правый таймаут
		// 4 - левый таймаут
		$TimerType = 0;
		if (     $Input["Count"] == 'Game')         {$TimerType = 1;}
		else if ($Input["Count"] == 'Break')        {$TimerType = 2;}
		else if ($Input["Count"] == 'TimeoutRight') {$TimerType = 3;}
		else if ($Input["Count"] == 'TimeoutLeft')  {$TimerType = 4;}

		if ($EventDB['Timer']['Type'] != $TimerType) {
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "[Timer Type] => " . $Input["Count"] . "\n";
			}
			$EventDB['Timer']['Type'] = $TimerType;
			SchedulerEvent($Action);
			return 1;
		}
	}
	else if ($Action == 'Min') {
		if ($EventDB['Timer']['Min'] != $Input['Count']) {
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "[Timer Min] => ${Input['Count']}\n";
			}
			$EventDB['Timer']['Min'] = $Input['Count'];
			SchedulerEvent($Action);
			return 1;
		}
	}
	else if ($Action == 'Sec') {
		if ($EventDB['Timer']['Sec'] != $Input['Count']) {
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "[Timer Sec] => ${Input['Count']}\n";
			}
			$EventDB['Timer']['Sec'] = $Input['Count'];
			SchedulerEvent($Action);
			return 1;
		}
	}
	else if ($Action == 'MSec') {
		if ($EventDB['Timer']['Min'] < 1 && $EventDB['Timer']['MSec'] != $Input['Count']) {
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "[Timer MSec] => ${Input['Count']}\n";
			}
			$EventDB['Timer']['MSec'] = $Input['Count'];
			return 1;
		}
	}
	else if ($Action == 'Status') {
		// 1 - таймер идет
		// 0 - таймер остановлен
		$Status = $Input["Count"] == 'Play' ? 1 : 0;

		if ($EventDB['Timer']['Status'] !== $Status) {
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "[Timer Status] => " . ($Status == 1 ? "Play" : "Stop") . "\n";
			}
			$EventDB['Timer']['Status'] = $Status;
			SchedulerEvent($Action);
			return 1;
		}
	}
	else if ($Action == 'AlarmMain') {
		// 1 - Основная ситрена
		$Bit=1;
		$Count = 0;
		if (($Input['Count'] & $Bit) == $Bit) {
			$Count = 1;
		}
		if ($EventDB['AlarmMain'] != $Count) {
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "[AlarmMain] => " . $Count . "\n";
			}
			$EventDB['AlarmMain'] = $Count;
			SchedulerEvent($Action);
			return 1;
		}
	}
	else if ($Action == 'AlarmTeam') {
		// 2 - Командная сирена

		$Bit=2;
		$Count = 0;
		if (($Input['Count'] & $Bit) == $Bit) {
			$Count = 1;
		}
		if ($EventDB['AlarmTeam'] != $Count) {
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "[AlarmTeam] => " . $Count . "\n";
			}
			$EventDB['AlarmTeam'] = $Count;
			SchedulerEvent($Action);
			return 1;
		}
	}
	else if ($Action == 'AlarmRef') {
		// 4 - Судейская сирена

		$Bit=4;
		$Count = 0;
		if (($Input['Count'] & $Bit) == $Bit) {
			$Count = 1;
		}
		if ($EventDB['AlarmRef'] != $Count) {
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "[AlarmRef] => " . $Count . "\n";
			}
			$EventDB['AlarmRef'] = $Count;
			SchedulerEvent($Action);
			return 1;
		}
	}
	else if ($Action == 'AlarmShort') {
		// 10 - 24 сек бросок.(не для хоккея)

		$Bit=8;
		$Count = 0;
		if (($Input['Count'] & $Bit) == $Bit) {
			$Count = 1;
		}
		if ($EventDB['AlarmShort'] != $Count) {
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "[AlarmShort] => " . $Count . "\n";
			}
			$EventDB['AlarmShort'] = $Count;
			SchedulerEvent($Action);
			return 1;
		}
	}
	else if ($Action == 'ScoreLeft') {
		if ($EventDB['Score']['Left'] != $Input['Count']) {
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "[Score Left] => ${Input['Count']}\n";
			}
			$EventDB['Score']['Left'] = $Input['Count'];
			SchedulerEvent($Action);
			return 1;
		}
	}
	else if ($Action == 'ScoreRight') {
		if ($EventDB['Score']['Right'] != $Input['Count']) {
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "[Score Right] => ${Input['Count']}\n";
			}
			$EventDB['Score']['Right'] = $Input['Count'];
			SchedulerEvent($Action);
			return 1;
		}
	}
	else if ($Action == 'Period') {
		if ($EventDB['Period'] != $Input['Count']) {
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "[Period] => ${Input['Count']}\n";
			}
			$EventDB['Period']  = $Input['Count'];
			SchedulerEvent($Action);
			return 1;
		}
	}

	return 0;
}
function SchedulerEvent($Action = 'None') {
	global $ini;
	global $EventDB;
	global $TriggerDB;
	$EventsType = ['min','sec','period','status','type','AlarmMain','AlarmTeam','AlarmRef','AlarmShort'];
	$powerPlayEvent = in_array($Action, ['PowerPlayAdd', 'PowerPlayEnd'], true) ? $Action : null;

	foreach($TriggerDB as $value) {
		if (!is_array($value)) {
			continue;
		}
		$enabled = isset($value['Enabled']) ? $value['Enabled'] : 0;
		if ((int)$enabled === 0) {
			continue;
		}

		$conditionsDB = isset($value['Events']) && is_array($value['Events']) ? $value['Events'] : $value;
		if (($conditionsDB['PowerPlay'] ?? null) !== $powerPlayEvent) {
			continue;
		}
		$matched = $conditions = $powerPlayEvent ? 1 : 0;
		foreach($EventsType as $check) {
			if (!array_key_exists($check, $conditionsDB)) {
				continue;
			}
			$conditions++;

			$current = null;
			if ($check === 'min') {
				$current = $EventDB['Timer']['Min'];
			}
			elseif ($check === 'sec') {
				$current = $EventDB['Timer']['Sec'];
			}
			elseif ($check === 'period') {
				$current = $EventDB['Period'];
			}
			elseif ($check === 'status') {
				$current = $EventDB['Timer']['Status'];
			}
			elseif ($check === 'type') {
				$current = $EventDB['Timer']['Type'];
			}
			elseif ($powerPlayEvent) {
				$current = $EventDB[$check];
			}
			if ((int)$conditionsDB[$check] === (int)$current) {
				$matched++;
			}
		}

		if ($conditions > 0 && $matched === $conditions) {
			$address = isset($value['Action']) ? $value['Action'] : '99/0/0';
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "Events >>>>>>>>>>>\n";
				echo "PRESS " . $address . "  >>>>>>>>>>>\n";
			}
			$fp = stream_socket_client($ini['COMPANION_ADDRESS']);
			if ($fp) {
				fwrite($fp, "LOCATION " . $address . " PRESS\n");
				fclose($fp);
			}
		}
	}
}


function FuncWorks($data, $connection) {
	global $TriggerDB;
	global $EventDB;
	global $EventDBList;
	global $users;
	global $TimerID;
	global $Start_time;
	global $ini;
	global $EventSelect;

	if (!empty($data)) {
		/**************** Наполняем базу 2 убрали счёт ********************************/
		$ReturnJsonToWeb = [];
		$data = rtrim($data);
		$dataJson = json_decode($data, true);
		// Данные в JSON формате
		if (json_last_error() === JSON_ERROR_NONE && $dataJson['Action'] != "") {
			$requestedTeam = $dataJson['TeamPosition'] ?? null;
			if (empty($dataJson['TeamPosition'])) {$dataJson['TeamPosition'] = 'Left';}
			elseif ($dataJson['TeamPosition'] != 'Left' && $dataJson['TeamPosition'] != 'Right') {$dataJson['TeamPosition'] = 'Left';}

			if ($ini["PrintConsoleInfo"] == "y") {
				echo "Action Json: {$dataJson['Action']}; Board: {$dataJson['Board']}; TeamPosition: {$dataJson['TeamPosition']};\n";
			}

			$action = $dataJson['Action'];
			if (in_array($action, ['ShowBoardTeamPlayer', 'ShowBoardTeamTrainer'], true) && isset($dataJson['EventUID']) && $dataJson['EventUID'] !== $EventDB['UID']) return;
			$board = $dataJson['Board'];
			$teamPosition = (!empty($dataJson['TeamPosition']) && $dataJson['TeamPosition'] === 'Right') ? 'Right' : 'Left';
			switch (true) {
				case $action === 'GetTriggers':
				case $action === 'SaveTriggers':
					try {
						$revision = $action === 'GetTriggers'
							? ReadTriggerFile()
							: WriteTriggerFile($dataJson['Triggers'] ?? null, $dataJson['Revision'] ?? null);
						$connection->send(json_encode([
							'dAction' => 'ListTriggers',
							'Revision' => $revision,
							'Triggers' => $TriggerDB
						]));
					} catch (RuntimeException $error) {
						$connection->send(json_encode(['dAction' => 'TriggerError', 'Message' => $error->getMessage()]));
					}
					return;
				case $action === "SetScoreMode":
					if (!in_array($dataJson['Value'] ?? null, ['manual', 'auto'], true)
						|| empty($EventDB['UID']) || ($dataJson['EventUID'] ?? null) !== $EventDB['UID']) {
						$connection->send(json_encode(['dAction' => 'ListCurrentEvent', 'Event' => $EventDB]));
						return;
					}
					$EventDB['ScoreMode'] = $dataJson['Value'];
					$ReturnJsonToWeb = [
						'dAction' => 'ScoreModeChanged',
						'Event' => $EventDB
					];
					break;
				case $action === 'EditGoalHistory':
				case $action === 'AddGoalHistory':
				case $action === 'DeleteGoalHistory':
				case $action === 'AddPowerPlayHistory':
				case $action === 'DeletePowerPlayHistory':
					$isGoal = in_array($action, ['AddGoalHistory', 'EditGoalHistory', 'DeleteGoalHistory'], true);
					$history = $isGoal ? 'GoalHistory' : 'PowerPlayHistory';
					$error = EditPlayerHistory($history, $action, $requestedTeam, $dataJson['Value'] ?? null, $dataJson['EventUID'] ?? null);
					if ($error !== null) {
						$connection->send(json_encode(['dAction' => $isGoal ? 'GoalError' : 'PowerPlayError', 'Message' => $error]));
						return;
					}
					$ReturnJsonToWeb = [
						'dAction' => $history.'Changed',
						'UID' => $EventDB['UID'],
						$history => $isGoal ? $EventDB[$history] : array_slice($EventDB[$history], -10)
					];
					break;
				case $action === "UpdateScore":
					// В ручном режиме не запускаем и связанные с пакетом триггеры.
					if (($EventDB['ScoreMode'] ?? 'auto') === 'manual') {
						return;
					}
					EditCurrentEvent('ScoreLeft',  ['Count' => $dataJson['ScoreLeft']]);
					EditCurrentEvent('ScoreRight', ['Count' => $dataJson['ScoreRight']]);
					EditCurrentEvent('Period',     ['Count' => $dataJson['Period']]);
					EditCurrentEvent('Min',        ['Count' => $dataJson['Min']]);
					EditCurrentEvent('Sec',        ['Count' => $dataJson['Sec']]);
					EditCurrentEvent('MSec',       ['Count' => $dataJson['MSec']]);
					EditCurrentEvent('Status',     ['Count' => $dataJson['Status']]);
					EditCurrentEvent('Type',       ['Count' => $dataJson['Type']]);
					EditCurrentEvent('AlarmMain',  ['Count' => $dataJson['AlarmMain']]);
					EditCurrentEvent('AlarmTeam',  ['Count' => $dataJson['AlarmTeam']]);
					EditCurrentEvent('AlarmRef',   ['Count' => $dataJson['AlarmRef']]);
					EditCurrentEvent('AlarmShort', ['Count' => $dataJson['AlarmShort']]);
					EditCurrentEvent('PowerPlay',  ['Count' => $dataJson['PowerPlay'] ?? null]);
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => "UpdateScore",
						"EventDB"     => $EventDB
					];
					break;
				// Получить все данные
				case $action === "GetAllDBEvent":
					$ReturnJsonToWeb = [
						"timestamp"         => time(),
						"dAction"           => "ListAllDBEvent",
						"Event"             => ReadDBEvent(($dataJson['Value'] && $dataJson['Value'] != "") ? $dataJson['Value'] : $EventSelect),
						"TeamArray"         => DBTeamsList(),
						"GameNameArray"     => DBGameName(),
						"GamePlaceArray"    => DBGamePlace(),
						"JudgesArray"        => DBJudges(),
						"CommentatorsArray" => DBCommentators()
					];
					break;
				// Получить базу текущего мероприятия
				case $action === "GetCurrentEvent":
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => "ListCurrentEvent",
						"Event"     => $EventDB
					];
					break;
				//Получить список мест проведений матчей
				case $action === "GetGamePlaceList":
					$ReturnJsonToWeb = [
						"timestamp"      => time(),
						"dAction"        => "ListGamePlace",
						"GamePlaceArray" => DBGamePlace(),
						"GamePlaceLogo" => ReadLogo($ini['DIR_LOGO_GAME_PLACE_LOCAL'])
					];
					break;
				//Получить список названий матчей
				case $action === "GetGameNameList":
					$ReturnJsonToWeb = [
						"timestamp"      => time(),
						"dAction"        => "ListGameName",
						"GameNameArray"  => DBGameName()
					];
					break;
				//Получить список судейской бригады
				case $action === "GetJudgesList":
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => "ListJudges",
						"JudgesArray" => DBJudges(),
						"PhotoJudges" => ['PHOTO_JUDGE_DEFAULT']
					];
					break;
				//Получить список комментаторов
				case $action === "GetCommentatorsList":
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => "ListCommentators",
						"CommentatorsArray" => DBCommentators(),
						"PhotoCommentators" => ['PHOTO_COMMENTATOR_DEFAULT'],
					];
					break;
				//Получить список игроков команды
				case $action === "GetTeamsPlayers":
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => "ListTeamsPlayers",
						"ListEvents"    => $EventDBList,
						"EventSelected" => $EventSelect,
						"PlayersLeft"   => $EventDB['PlayerLeft'],
						"PlayersRight"  => $EventDB['PlayerRight']
					];
					break;
				//Получить информацию по команде
				case $action === "GetTeam":
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => "TeamInfo",
						"Team"      => ReadDBTeam($dataJson['Value']),
						"PhotoPlayers" => ReadPhotoPlayers($ini['DIR_PHOTO_PLAYERS_LOCAL']),
						"LogoTeams"    => ReadLogo($ini['DIR_LOGO_TEAMS_LOCAL'])
					];
					unset($PhotoPlayers);
					break;
				//Получить список команд
				case $action === "GetTeamsList":
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => "ListTeams",
						"ListTeams" => DBTeamsList()
					];
					break;
				//Получить список мероприятий
				case $action === "GetEventsList":
					$ReturnJsonToWeb = [
						"timestamp"   => time(),
						"dAction"     => "ListEvents",
						"ListEvents"  => $EventDBList,
						"ScoreMode"   => $EventDB['ScoreMode'] ?? 'auto',
						"SelectEvent" => $EventDB['UID'],
					];
					break;
				//
				case $action === "ChangeCurrentEvent":
					$TempEventsList = false;
					$TempEventsList = ReadDBEvent($dataJson['Value']);
					if (!is_array($TempEventsList)) {
						echo "В списке мероприятий нет такого мероприятия.\n";
						$ReturnJsonToWeb = false;
						break;
					}
					
					//Записываем данные из памяти в файл
					WriteDBEvent();
					
					//ту мы меняем файл с выбранным мероприятием
					WriteEventSelect($dataJson['Value']);
					
					ReadEventSelect();
					
					//Читаем базу нового мероприятия из файла
					$EventDB = null;
					unset($EventDB);
					ReadDBEvent();
					UpdatePPL();
					UpdateHistoryVariables('GoalHistory', 'GOAL');
					
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => "ChangeCurrentEvent"
					];
					break;
				//
				case $action === "SendTimer":
					if ($EventDB['GameOver'] == 1) {
						$EventDB['Timer'] = "99:99";
						break;
					}
					list($minutes, $second) = explode(":", $dataJson['Value']);
					if ($minutes < 1) {$minutes = 0;}
					if ($second < 1) {$second = 0;}
					if ($minutes >= 45) {$minutes = $minutes-45;}
					$minutes = $minutes * 60;
					$Start_time = $minutes + $second;
					$EventDB['Timer'] = $dataJson['Value'];
					break;
				//Текущая погода
				case $action === "SendGameWeather":
					$EventDB['GameWeather'] = $dataJson['Value'];
					break;
				//Текущая температура
				case $action === "SendGameTemperature":
					$EventDB['GameTemperature'] = $dataJson['Value'];
					break;
				//Изменить комментатора
				case $action === "SendCommentator":
					if ($dataJson['Board'] < 1 && $dataJson['Board'] > 9) {
						break;
					}
					$tempCommentators = DBCommentators();
					if (!array_key_exists($dataJson['Value'], $tempCommentators)) {
						echo "Такого комментатора нет!\n";
						break;
					}
					for ($i = 1; $i <= 9; $i++) {
						echo "The number is: $i <br>";
						if ($dataJson['Board'] == $i) {
							$EventDB['Commentators'][$i] = $tempCommentators[$dataJson['Value']];
							$EventDB['Commentators'][$i]['UID'] = $dataJson['Value'];		
						}
					}
					empty($tempCommentators);
					break;
				//Изменить комментатора на мероприятии
				case $action === "ChangeCommentator":
					if ($dataJson['Index'] < 1 && $dataJson['Index'] > 9) {
						break;
					}
					if ($dataJson['UID'] != 0) {
						$tempCommentators = DBCommentators();
						if (!array_key_exists($dataJson['UID'], $tempCommentators)) {
							//echo "Такого комментатора нет!\n";
							empty($tempCommentators);
							break;
						}
					}
					
					if ($EventDB['UID'] == $dataJson['EventUID']) {
						if ($dataJson['Index'] > 1 && $dataJson['UID'] == 0) {
							unset($EventDB['Commentators'][$dataJson['Index']]);
							echo "Комментатор удален в текущей базе\n";
						}
						else {
							$EventDB['Commentators'][$dataJson['Index']] = $tempCommentators[$dataJson['UID']];
							$EventDB['Commentators'][$dataJson['Index']]['UID'] = $dataJson['UID'];
							echo "Комментаторы в текущей базе\n";
						}
					}
					else {
						$EventDBtemp = ReadDBEvent($dataJson['EventUID']);
						if ($dataJson['Index'] > 1 && $dataJson['UID'] == 0) {
							unset($EventDBtemp['Commentators'][$dataJson['Index']]);
							echo "Комментатор удален в базе\n";
						}
						else {
							$EventDBtemp['Commentators'][$dataJson['Index']] = $tempCommentators[$dataJson['UID']];
							$EventDBtemp['Commentators'][$dataJson['Index']]['UID'] = $dataJson['UID'];
							echo "Комментаторы в другой базе\n".$EventDB['UID'] . " - " . $dataJson['EventUID'];
						}
					}
					//DBEvent('ChangeCommentator', $dataJson['EventUID'], $EventDBtemp);
					empty($EventDBtemp);
					empty($tempCommentators);
					break;
				//Изменить судью на поле
				case $action === "ChangeJudge":
					if ($dataJson['Board'] < 1 && $dataJson['Board'] > 4) {
						break;
					}
					$JudgeNameID[1] = 'First';
					$JudgeNameID[2] = 'Second';
					$JudgeNameID[3] = 'Third';
					$JudgeNameID[4] = 'Fourth';

					if ($dataJson['Value'] == 0 && $dataJson['Board'] != 1) {
						$tempJudge[0] = [
							'UID'      => "",
							'Number'   => 0,
							'FullName' => ""
						];
					}
					else {
						$tempJudge = DBJudges();
						if (!array_key_exists($dataJson['Value'], $tempJudge)) {
							echo "Такого судьи нет!\n";
							break;
						}
					}
					

					for ($i = 1; $i <= 4; $i++) {
						echo "The number is: $i <br>";
						if ($dataJson['Board'] == $i) {
							$EventDB['Judge'.$JudgeNameID[$i]] = $tempJudge[$dataJson['Value']];
							$EventDB['Judge'.$JudgeNameID[$i]]['UID'] = $dataJson['Value'];
						}
					}
					empty($tempJudge);
					break;
				// Название матча: Создать, сохранить и удалить
				case $action === "DeleteGameName":
				case $action === "SaveGameName":
				case $action === "CreateGameName":
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => "ListGameName",
						"GameNameArray"  => DBGameName($dataJson['Action'], $dataJson['Value'])
					];
					break;
				// Место проведения матча: Создать, сохранить и удалить
				case $action === "DeleteGamePlace":
				case $action === "SaveGamePlace":
				case $action === "CreateGamePlace":
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => "ListGamePlace",
						"GamePlaceArray" => DBGamePlace($dataJson['Action'], $dataJson['Value']),
						"GamePlaceLogo"  => ReadLogo($ini['DIR_LOGO_GAME_PLACE_LOCAL'])
					];
					break;
				// Судейская бригада: Создать, сохранить и удалить
				case $action === "DeleteJudge":
				case $action === "SaveJudge":
				case $action === "CreateJudge":
					$ReturnJsonToWeb = [
						"timestamp"   => time(),
						"dAction"     => "ListJudges",
						"JudgesArray" => DBJudges($dataJson['Action'], $dataJson['Value']),
						"PhotoJudges" => ['PHOTO_JUDGE_DEFAULT']
					];
					break;
				// Комментаторы: Создать, сохранить и удалить
				case $action === "DeleteCommentator":
				case $action === "SaveCommentator":
				case $action === "CreateCommentator":
					$ReturnJsonToWeb = [
						"timestamp"   => time(),
						"dAction"     => "ListCommentators",
						"CommentatorsArray" => DBCommentators($dataJson['Action'], $dataJson['Value']),
						"PhotoCommentators" => ['PHOTO_COMMENTATOR_DEFAULT'],
					];
					break;
				// 
				case $action === "DeleteTeamList":
				case $action === "SaveTeamList":
				case $action === "CreateTeamList":
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => "ListTeams",
						"ListTeams" => DBTeamsList($dataJson['Action'], $dataJson['Value'])
					];
					break;
				//
				case $action === "DeleteEvent":
				case $action === "SaveEventName":
				case $action === "SaveEvent":
				case $action === "CreateEvent":
					DBEvent($dataJson['Action'], $dataJson['EventUID'] ?? false, $dataJson['Value']);
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => "ListEvents",
						"ListEvents" => $EventDBList,
						"Event" => $EventDB,
					];
					break;
				//
				case $action === "SaveCurrentTeamPlayers":
					if ($EventSelect == $dataJson['Value']['EventUID']) {
						/*echo "EventUID: " . $dataJson['Value']['EventUID'] .  ";\n";*/
						if ($EventDB['Player' . $dataJson['Position']]['UID'] == $dataJson['Value']['TeamUID']) {
							/*echo "TeamUID: " . $dataJson['Value']['TeamUID'] .  ";\n";*/
							$EventDB['Player' . $dataJson['Position']]['Players'] = $dataJson['Value']['TeamPlayers'];
						}
						else {
							echo "Комментатор: Команды не совпадают! \n";
						}
					}
					else {
						echo "Комментатор: Базы не совпадают! \n";
					}
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => "ListTeamsPlayers",
						"ListEvents"    => $EventDBList,
						"EventSelected" => $EventSelect,
						"PlayersLeft"  => $EventDB['PlayerLeft'],
						"PlayersRight" => $EventDB['PlayerRight']
					];
					break;
				case $action === "UpdateGoalHistory":
					UpdateHistoryVariables('GoalHistory', 'GOAL');
					return;
				case $action === "UpdatePPL":
					UpdatePPL();
					return;
				// Обновить список игроков левой команды на StreamDeck
				case $action === "UpdateFPL":
					$tempArrayPlayers = [];
					foreach($EventDB['PlayerLeft']['Players'] as $value) {
						if ($value['Enable'] == 1) {
							$tempArrayPlayers[] = $value['Key'];
						}
					}
					sort($tempArrayPlayers);
					$fps = stream_socket_client($ini['COMPANION_ADDRESS']);
					if ($fps) {
						for ($i=1; $i<=24 ; $i++) {
							if (isset($tempArrayPlayers[$i-1])) {
								$tempUIDPlayer = $tempArrayPlayers[$i-1];
							}
							else {
								$tempUIDPlayer = "";
							}
							fwrite($fps, "CUSTOM-VARIABLE TPL" . $i . " SET-VALUE " . $tempUIDPlayer . "\n");
						}
						fclose($fps);
					}
					$tempArrayPlayers = null;
					unset($tempArrayPlayers);
					break;
				// Обновить список игроков правой команды на StreamDeck
				case $action === "UpdateFPR":
					$tempArrayPlayers = [];
					foreach($EventDB['PlayerRight']['Players'] as $value) {
						if ($value['Enable'] == 1) {
							$tempArrayPlayers[] = $value['Key'];
						}
					}
					sort($tempArrayPlayers);
					$fps = stream_socket_client($ini['COMPANION_ADDRESS']);
					if ($fps) {
						for ($i=1; $i<=24 ; $i++) {
							if (isset($tempArrayPlayers[$i-1])) {
								$tempUIDPlayer = $tempArrayPlayers[$i-1];
							}
							else {
								$tempUIDPlayer = "";
							}
							fwrite($fps, "CUSTOM-VARIABLE TPR" . $i . " SET-VALUE " . $tempUIDPlayer . "\n");
						}
						fclose($fps);
					}
					$tempArrayPlayers = null;
					unset($tempArrayPlayers);
					break;
				// Увеличить или уменьшить счет левой команде
				case $action === "CountPlayerLeftPlus":
				case $action === "CountPlayerLeftMinus":
				// Увеличить или уменьшить счет правой команде
				case $action === "CountPlayerRightPlus":
				case $action === "CountPlayerRightMinus":
				// Увеличить или уменьшить счет команды в зависимости от позиции
				case $action === "CountPlayerPlus":
				case $action === "CountPlayerMinus":
				// Обновить период матча
				case $action === "PeriodPlus":
				case $action === "PeriodMinus":
					if (($EventDB['ScoreMode'] ?? 'auto') !== 'manual'
						|| (isset($dataJson['EventUID']) && $dataJson['EventUID'] !== $EventDB['UID'])) {
						$connection->send(json_encode(['dAction' => 'ListCurrentEvent', 'Event' => $EventDB]));
						return;
					}
					$delta = str_ends_with($action, 'Plus') ? 1 : -1;
					if (str_starts_with($action, 'Period')) {
						$period = max(0, (int)$EventDB['Period']);
						$EventDB['Period'] = max(0, $period + $delta);
					} else {
						// Поддерживаем и старые команды CountPlayerLeftPlus и CountPlayerRightMinus.
						$side = str_contains($action, 'Left') ? 'Left' : (str_contains($action, 'Right') ? 'Right' : $teamPosition);
						$score = max(0, (int)$EventDB['Score'][$side]);
						$EventDB['Score'][$side] = max(0, $score + $delta);
					}
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => "UpdateScore",
						"EventDB"   => $EventDB
					];
					break;
				//Перезагрузка титров
				case $action === "Reload":
				//Очистить Титры
				case $action === "Clear":
					//echo "Перезагрузить: Титры\n";
					$ReturnJsonToWeb = [
						"timestamp"    => time(),
						"dAction"      => $action,
						"Board"        => $board
					];
					break;
				// Фиксировать конец текущего периода
				case $action === "FixEndPeriod":
					$EventDB['CountFixPeriod'][$EventDB['Period']['Count']] = [
						'Left'  => (int)$EventDB['CountPlayerLeft']['Count'],
						'Right' => (int)$EventDB['CountPlayerRight']['Count']
					];
					break;
				// Фиксировать конец матча
				case $action === "FixGameOver":
					$EventDB['CountFixPeriod'][6] = [
						'Left'  => (int)$EventDB['CountPlayerLeft']['Count'],
						'Right' => (int)$EventDB['CountPlayerRight']['Count'],
						'Period' => $EventDB['Period']['Count']
					];
					//$EventDB['GameOverTemp'] = 1;
					break;
				//#########################################################################
				case $action === "ShowGoalHistoryTop":
				case $action === "ShowGoalHistory":
				case $action === "ShowPowerPlayHistory":
					$upperGoal = $action === 'ShowGoalHistoryTop';
					$isGoal = $upperGoal || $action === 'ShowGoalHistory';
					$history = $isGoal ? 'GoalHistory' : 'PowerPlayHistory';
					if (isset($dataJson['EventUID']) && $dataJson['EventUID'] !== $EventDB['UID']) return;
					$id = $dataJson['Value'] ?? $dataJson['ID'] ?? null;
					if (!is_int($id) && !(is_string($id) && ctype_digit($id))) return;
					$index = array_search((int)$id, array_column($EventDB[$history], 'ID'), true);
					if ($index === false) return;
					$entry = $EventDB[$history][$index];
					if ($isGoal && empty($entry['Num'])) return;
					$teamPosition = $entry['Team'];
					$dataJson['Value'] = $entry['Num'];
					if (!$isGoal) $penalty = $entry;
					$action = $isGoal ? 'ShowBoardPlayerGoal' : 'ShowBoardTeamPlayerEjection';
					if ($upperGoal) $action = 'ShowBoardGoalTop';
					// Используем ту же карточку, что и при показе из панели.
				case $action === "ShowBoardTeamPlayerEjection":
				// Показать карточку игрока забившего гол
				case $action === "ShowBoardPlayerGoal":
				case $action === "ShowBoardTeamPlayerPlayerGoal":
				// Показать карточку игрока
				case $action === "ShowBoardTeamPlayer":
					echo "Action Value: " . $dataJson['Value'] .  ";\n";
					if ($dataJson['Value'] > 0 && $dataJson['Value'] < 999) {
						$tempTeamPlayerDB = null;
						foreach ($EventDB['Player'.$teamPosition]['Players'] as $tempPlayerInfo) {
							if ($tempPlayerInfo["Key"] == $dataJson['Value']) {
								$tempTeamPlayerDB = $tempPlayerInfo;
							}
						}
						if (is_array($tempTeamPlayerDB)) {
							$tempTeamPlayerDB["TeamLogo"] = $EventDB['Player'.$teamPosition]['Logo'];
							if (!empty($upperGoal)) $tempTeamPlayerDB['Goal'] = $entry;
							if (isset($penalty)) {
								$tempTeamPlayerDB['PenaltyTime'] = sprintf('%02d:%02d', $penalty['Min'], $penalty['Sec']);
							}
							
							$ReturnJsonToWeb = [
								"timestamp" => time(),
								"dAction"   => $action,
								"Board"     => $board,
								"EventDB"   => $EventDB,
								"TeamPosition" => $teamPosition,
								"Value"     => $tempTeamPlayerDB
							];
						}
						$tempTeamPlayerDB = null;
					}
					break;
				case $action === "ShowBoardGoal":
				case $action === "ShowBoardGoal2":
					if (isset($dataJson['EventUID']) && $dataJson['EventUID'] !== $EventDB['UID']) return;
					if (empty($EventDB['UID']) || !in_array($requestedTeam, ['Left', 'Right'], true)) return;
					if (empty($EventDB['GameOverTemp']) || empty($EventDB['GameOver'])) {
						$EventDB['GoalHistory'][] = NewGoalEntry($teamPosition);
					}
					$ReturnJsonToWeb = [
						'timestamp' => time(), 'dAction' => $action, 'Board' => $board,
						'TeamPosition' => $teamPosition, 'Team' => $EventDB['Player'.$teamPosition],
						'Logo' => $EventDB['Player'.$teamPosition]['Logo'] ?? '',
						'UID' => $EventDB['UID'], 'GoalHistory' => $EventDB['GoalHistory']
					];
					break;
				// Раздевалка команды
				case $action === "ShowBoardTeamRoom":
				// Команда без вратаря 6 человек на поле
				case $action === "ShowBoardTeamEmptyNet":
				// Штрафной бросок (Пенальти)
				case $action === "ShowBoardTeamPenaltyShot":
				// Отложеный штраф
				case $action === "ShowBoardTeamDelayedPenalty":
				// замена вратаря на шестого полевого игрока
				case $action === "ShowBoardTeamPullGoalie":
				// Показать стартовый состав команды
				case $action === "ShowBoardTeamRoster":
				// Показать первую пятерку команды
				case $action === "ShowBoardStart5Player":				
					$ReturnJsonToWeb = [
						"timestamp"   => time(),
						"dAction"     => $action,
						"Board"       => $board,
						"TeamPosition" => $teamPosition,
						"Team"         => $EventDB['Player' . $teamPosition]
					];
					break;
				// Показать тренера команды
				case $action === "ShowBoardTeamTrainer":
					if (trim($EventDB['Player' . $teamPosition]['Trainer'] ?? '') === '') return;
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => $action,
						"Board"     => $board,
						"TeamPosition" => $teamPosition,
						"Team"         => $EventDB['Player' . $teamPosition]
					];
					break;
				
				//#### Team Action #########################################################
				// Комментаторы
				case $action === "ShowBoardCommentators":
				// Судейский состав
				case $action === "ShowBoardJudges":
				// ГЕО (Название арены, дата, погода)
				case $action === "ShowBoardWelcome":
				// Логотип №1
				case $action === "ShowBoardLogo1":
				// Стартовая заставка
				case $action === "ShowBoardStart":
				// Пауза
				case $action === "ShowBoardPause":
				// Счёт
				case $action === "ShowBoardCount":
				// Показать первую пятерку обеих команд
				case $action === "ShowBoardStart5LeftAndRight":
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => $action,
						"Board"     => $board,
						"EventDB"   => $EventDB
					];
					break;
				// Счёт на начало периода
				case $action === "ShowBoardStartPeriod":
				// Счёт на конец периода
				case $action === "ShowBoardEndPeriod":
				// Финальный счет
				case $action === "ShowBoardFinalResultBottom":
					$ReturnJsonToWeb = [
						"timestamp"        => time(),
						"dAction"          => $action,
						"Board"            => $board,
						"EventDB"          => $EventDB,
						"NumberPeriod"     => (int)$dataJson['Value'],
					];
					break;
				// Буллиты
				case $action === "SetShootoutFirst":
				case $action === "ResumeShootout":
				case $action === "SetShootoutMode":
				case $action === "ShowBoardShootoutUpdate":
				case $action === "ShowBoardShootout":
					if (isset($dataJson['EventUID']) && $dataJson['EventUID'] !== ($EventDB['UID'] ?? null)) return;
					if ($action !== 'ShowBoardShootout' && !empty($EventDB['GameOverTemp']) && !empty($EventDB['GameOver'])) {
						$connection->send(json_encode(['dAction' => 'ShootoutError', 'Message' => 'Матч завершён.']));
						return;
					}
					$series = $EventDB['Shootout'] ?? ['Mode' => 3, 'Left' => [], 'Right' => []];
					$error = ApplyShootoutCommand($series, $action, $requestedTeam, $dataJson['Value'] ?? null);
					if ($error !== null) {
						$connection->send(json_encode(['dAction' => 'ShootoutError', 'Message' => $error]));
						return;
					}
					$EventDB['Shootout'] = $series;
					if ($action !== 'ShowBoardShootout') $action = 'ShowBoardShootoutUpdate';
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => $action,
						"Board"     => $board,
						"Left"      => [
							"Logo"      => $EventDB['PlayerLeft']['Logo'],
							"ShortName" => $EventDB['PlayerLeft']['ShortName']
						],
						"Right"      => [
							"Logo"      => $EventDB['PlayerRight']['Logo'],
							"ShortName" => $EventDB['PlayerRight']['ShortName']
						],
						"UID"       => $EventDB['UID'],
						"Shootout"  => $series
					];
					break;

				// Скрыть титры
				case str_starts_with($action ?? '', 'Hide'):
					$ReturnJsonToWeb = [
						"timestamp" => time(),
						"dAction"   => $action,
						"Board"     => $board
					];
					break;
				//Перезагрузка конфиг. файла
				case $action === "ReOpenINI":
					// Обрабатываем конфигурационный файл по умолчанию: config-default.ini
					$configDefault = parse_ini_file(__DIR__ . "/config-default.ini");
					// Обрабатываем локальный конфигурационный файл: config-local.ini
					if (file_exists(__DIR__ . "/config-local.ini")) {
						$configLocal = parse_ini_file(__DIR__ . "/config-local.ini");
						$ini = array_merge($configDefault, $configLocal);
						unset($configLocal);
					}
					else {
						$ini = $configDefault;
					}

					unset($configDefault);

					if (!is_array($ini)) {
						print_r($ini);
						echo "Не удалось прочитать конфигурационный файл.\n";
						exit;
					}
					break;
				//
				default:
					if ($ini["PrintConsoleInfo"] == "y") {
						echo "Нет такой команды!\n";
					}
			}
		}
		else {
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "Action: " . $data .  ";\n";
				echo "Нет такой команды!\n";
			}
		}
		
		if (is_array($ReturnJsonToWeb) && array_key_exists('dAction', $ReturnJsonToWeb)) {
			foreach($users as $recipient) {
				$recipient['connect']->send(json_encode($ReturnJsonToWeb));
			}
		}
		$saved = WriteDBEvent();
		if (isset($action) && in_array($action, ['AddGoalHistory', 'EditGoalHistory'], true)) {
			$connection->send(json_encode($saved === false
				? ['dAction' => 'GoalError', 'Message' => 'Не удалось записать изменения в файл матча.']
				: ['dAction' => 'GoalSaved', 'UID' => $EventDB['UID']]));
		}
		// Сначала отправляем анимацию в эфир, затем обновляем Companion.
		if (isset($action) && in_array($action, ['ShowBoardGoal', 'ShowBoardGoal2'], true)) {
			UpdateHistoryVariables('GoalHistory', 'GOAL');
		}
		empty($ReturnJsonToWeb);
	}
	return 1;
}

$ws_worker = new Worker("websocket://0.0.0.0:" . $ini["WebSocketPort"]);

// Тут храним пользовательские соединения
$users = [];

$ws_worker->onConnect = function($connection) use (&$ini, &$users) {
	$connection->onWebSocketConnect = function($connection) use (&$users, &$ini) {
		$users[$connection->id]['connect'] = $connection;
		$RemoteIP = (string)$connection->getRemoteIp();
		if (array_key_exists($RemoteIP, $ini)) {
			if ($ini[$RemoteIP] != "") {
				$users[$connection->id]['admin'] = 1;
				$users[$connection->id]['role']  = [];
				foreach(explode(",", $ini[$RemoteIP]) as $val) {
					array_push($users[$connection->id]['role'], trim($val));
				}
				if ($ini["PrintConsoleInfo"] == "y") {echo "Пользователь Администратор\n";}
			}
			else {
				$users[$connection->id]['admin'] = 0;
				if ($ini["PrintConsoleInfo"] == "y") {echo "Пользователь НЕ Администратор\n";}
			}
		}
		else {
			$users[$connection->id]['admin'] = 0;
			if ($ini["PrintConsoleInfo"] == "y") {echo "Пользователь НЕ Администратор\n";}
		}
	};
	if ($ini["PrintConsoleInfo"] == "y") {echo "Клиент подключился, с IP:" . $connection->getRemoteIp() . "\n";}
};

$ws_worker->onMessage = function($connection, $data) use (&$EventDB, &$ini, &$users) {
	if ($users[$connection->id]['admin'] == 1) {
		if (in_array('All', $users[$connection->id]['role'], true)) {
			if ($ini["PrintConsoleInfo"] == "y") {
				echo "---------------------------------------------------------------------\n";
				echo "У пользователя полные права\n";
			}
			FuncWorks($data, $connection);
		}
		else {
			if ($ini["PrintConsoleInfo"] == "y") {echo "У пользователя нет прав на выполнение команд!\n";}
		}
	}
};

$ws_worker->onWorkerStart = function() use (&$users) {
	ReadDBEvent();
	UpdatePPL();
	UpdateHistoryVariables('GoalHistory', 'GOAL');

	// Поддерживаем соединения при простое. Браузер автоматически отвечает Pong.
	Timer::add(20, function() use (&$users) {
		foreach ($users as $user) {
			// Пустой WebSocket Ping без дополнительного обрамления Workerman.
			$user['connect']->send("\x89\x00", true);
		}
	});
};

$ws_worker->onClose = function($connection) use(&$users, &$ini) {
	// unset parameter when user is disconnected
	unset($users[$connection->id]);
	if ($ini["PrintConsoleInfo"] == "y") {echo "Клиент отключился, с IP:" . $connection->getRemoteIp() . "\n";}
};

// Run worker
Worker::runAll();
