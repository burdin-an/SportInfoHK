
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
 * @license   http://www.opensource.org/licenses/mit-license.php MIT License
 * @version   1.0.5
 */
// Порт для Web Socket
//const WebSocketPort = 8200;
let EventDBLocal = {
	'Score': {
		'Left': -1,
		'Right': -1,
	},
	'Period': -1,
	'Timer': {
		'Status': -1,
		'Type': -1,
		'Min': -1,
		'Sec': -1,
		'MSec': -1,
	},
	'DelPlayer': {
		'Left' : {
			'Line1': {
				'Num': 0,
				'Min': 0,
				'Sec': 0,
			},
			'Line2': {
				'Num': 0,
				'Min': 0,
				'Sec': 0,
			},
			'Line3': {
				'Num': 0,
				'Min': 0,
				'Sec': 0,
			}		
		},
		'Right': {
			'Line1': {
				'Num': 0,
				'Min': 0,
				'Sec': 0,
			},
			'Line2': {
				'Num': 0,
				'Min': 0,
				'Sec': 0,
			},
			'Line3': {
				'Num': 0,
				'Min': 0,
				'Sec': 0,
			}
		},
	},
	'PowerPlay': {
		'Left': {
			'Line1' : {
				'Num': 0,
				'Min': 0,
				'Sec': 0,
			},
			'Line2' : {
				'Num': 0,
				'Min': 0,
				'Sec': 0,
			},
			'Line3' : {
				'Num': 0,
				'Min': 0,
				'Sec': 0,
			},
			'Min': 0,
			'Sec': 0,
			'Count': 0,
		},
		'Right': {
			'Line1': {
				'Num': 0,
				'Min': 0,
				'Sec': 0,
			},
			'Line2': {
				'Num': 0,
				'Min': 0,
				'Sec': 0,
			},
			'Line3': {
				'Num': 0,
				'Min': 0,
				'Sec': 0,
			},
			'Min': 0,
			'Sec': 0,
			'Count': 0,
		},
		'Position': 'Left', // Left, Right, Both 
		'Min': 0,
		'Sec': 0
	},
};
let EventDB = [];
let JsonData;
let boardOpen = {
	'Count': false,
	'Logo1': false,
	'Start': false,
	'Judges': false,
	'Start5': false,
	'TrainerTeam': false,
	'Welcome': false,
	'PlayerTeam': false,
	'Commentators': false,
	'EndPeriod': false,
	'StartPeriod': false,
	'Timer': false,
	'Start5LeftAndRight': false,
	'EmptyNet': false,
	'PenaltyShot': false,
	'DelayedPenalty': false,
	'PullGoalie': false,
	'PlayerGoal': false,
	'PlayerEjection': false,
	'Pause': false,
	'Finish': false,
};
let boardConfigure = false;
let RolePlayer = {
	'FF': 'Нападающий',
	'GT': 'Вратарь',
	'DD': 'Защитник'
};
let RolePlayer_en = {
	'FF': 'FORWARD',
	'GT': 'GOALTENDER',
	'DD': 'DEFENSEMEN'
};

const ConfigShowTimer = false;

// Таймер закрытия панели
let timerCloseBoardCount;
let timerWelcome;

window.addEventListener("load", (event) => {
	let pendingEjection = null;
	let pendingGoal = null;
	let pendingGoalTop = null;
	let goalTop = null;
	function showGoalTop(data) {
		if (LocationIsStatic && data.dAction !== LocationStaticAction) return;
		if (typeof FS_BoardGoalTop !== 'function') {
			pendingGoalTop = data;
			return;
		}
		goalTop?.remove();
		goalTop = FS_BoardGoalTop(data);
	}
	function hideGoalTop(immediate = false) {
		pendingGoalTop = null;
		if (immediate) goalTop?.remove();
		else goalTop?.hide();
	}
	window.addEventListener('templateLoaded', () => {
		if (pendingGoalTop) showGoalTop(pendingGoalTop);
		pendingGoalTop = null;
		if (pendingGoal && typeof FS_BoardPlayerGoal === 'function') {
			showBoardPlayerGoal(pendingGoal, 'PlayerGoal');
		}
		pendingGoal = null;
		if (pendingEjection && typeof FS_BoardPlayerEjection === 'function') {
			showBoardPlayerEjection(pendingEjection, 'PlayerEjection');
		}
		pendingEjection = null;
	}, {once: true});

	function connect() {
		var ws = new WebSocket(WebSocketURL);
		ws.onopen = function() {
			if (debuging != false) {console.log('WebSocket connected');};
		};

		ws.onmessage = function(evt) {
			let JsonData = JSON.parse(evt.data);
			let Action = JsonData?.dAction ?? '';
			let Board  = JsonData?.Board ?? '';
			let TeamPosition  = JsonData?.TeamPosition ?? '';
			if (Action === '') {
				if (debuging != false) {console.log('WebSocket empty messages');};
				return false;
			}
			//Обновить табло
			if (Action == 'UpdateScore' && (boardOpen['Count'] || boardOpen['Timer'] || boardOpen['Pause'])) {
				//showBoardPause('Pause');
				//console.log(JsonData.EventDB);
				if (JsonData.EventDB.Score.Left != EventDBLocal.Score.Left) {
					const IDScoreLeft       = document.getElementById('CountClassPlayerLeftCount');
					if (IDScoreLeft)      { IDScoreLeft.innerText = JsonData.EventDB.Score.Left;}
				}
				if (JsonData.EventDB.Score.Right != EventDBLocal.Score.Right) {
					const IDScoreRight       = document.getElementById('CountClassPlayerRightCount');
					if (IDScoreRight)      { IDScoreRight.innerText = JsonData.EventDB.Score.Right;}
				}
				if (JsonData.EventDB.Period != EventDBLocal.Period) {
					Period(JsonData.EventDB);
				}
				
				if (JsonData.EventDB.Timer.Min != EventDBLocal.Timer.Min || JsonData.EventDB.Timer.Sec != EventDBLocal.Timer.Sec || JsonData.EventDB.Timer.MSec != EventDBLocal.Timer.MSec) {
					Timer(JsonData.EventDB);
				}
				if (JsonData.EventDB.Timer.Type != EventDBLocal.Timer.Type) {
					TimerType(JsonData.EventDB);
				}
				if (boardOpen['Count']) {
					PowerPlay(JsonData.EventDB);
				}
				EventDBLocal = JsonData.EventDB;
			}
			// Первые данные
			else if (Action == 'InitBoardCount') {
				EventDB['CountPlayerLeft']      = JsonData.CountPlayerLeft;
				EventDB['CountPlayerRight']     = JsonData.CountPlayerRight;
				EventDB['PlayerLeftShortName']  = JsonData.PlayerLeft.ShortName;
				EventDB['PlayerLeftFullName']   = JsonData.PlayerLeft.FullName;
				EventDB['PlayerRightShortName'] = JsonData.PlayerRight.ShortName;
				EventDB['PlayerRightFullName']  = JsonData.PlayerRight.FullName;
				EventDB['Period']               = JsonData.Period;
				EventDB['Timer']                = JsonData.Timer;
			}
			else if (BoardType == Board || Board == 'All') {
				//const LocationStatic = window.location.search.slice(1).split("&")[0];

				//if (LocationStatic.split("=")[0] == 'staticAction') {
				//	LocationIsStatic = true;
				//	LocationStaticAction = LocationStatic.split("=")[1];
				//}
				// Открыть титры с шаблонами для:
				// OBS - титры для интернета
				// TV - титры для телевизионщиков
				// Tablo - титры для куба
				// ,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,, надо разобраться с директорией и шаблонами !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
				
				switch (true) {
					// Перезагрузить титры
					case Action === 'Reload':
						window.location.href = window.location.href;
						document.location.reload();
						break;
					//Очистить экран --------------------------------------------------------------------------------------------------!!!!!!!!!!!!!!!!!!!!
					case Action === 'Clear':
						hideGoalTop(true);
						pendingGoal = null;
						pendingEjection = null;
						if (boardOpen['Count']) {
							cleanBoardPersonal();
						}
						break;
					//Скрыть
					case Action?.startsWith('Hide'):
						if (Action === 'HideGoalTop' || Action === 'HidePlayerGoal' || Action === 'HideCount') hideGoalTop();
						if (Action === 'HidePlayerGoal') pendingGoal = null;
						if (Action === 'HidePlayerEjection') pendingEjection = null;
						hideBoard(Action.replace("Hide", ""));
						break;
					//Показать: Верхний счёт и время
					case Action === 'ShowBoardCount':
						showBoardCount(JsonData,'Count');
						break;
						//Показать: Логотип №1
					case Action === 'ShowBoardLogo1':
						showBoardLogo1(JsonData,'Logo1');
						break;
					//Показать: Команды
					case Action === 'ShowBoardStart':
						showBoardStart(JsonData,'Start');
						break;
					//Показать: Стартовый состав команды
					case Action === 'ShowBoardTeamRoster':
						showBoardTeamRoster(JsonData,'TeamRoster');
						break;
					//Показать: Стартовые пятерки команды
					case Action === 'ShowBoardStart5Player':
						showBoardStart5Player(JsonData,'Start5Player');
						break;
					//Показать: Стартовые пятерки обеих команд
					case Action === 'ShowBoardStart5LeftAndRight':
						showBoardStart5LeftAndRight(JsonData,'Start5LeftAndRight');
						break;
					//Показать: Гео 
					case Action === 'ShowBoardWelcome':
						showBoardWelcome(JsonData, 'Welcome');
						break;
					//Показать: Судейская бригада
					case Action === 'ShowBoardJudges':
						showBoardJudges(JsonData, 'Judges');
						break;
					//Показать: Комментаторы
					case Action === 'ShowBoardCommentators':
						showBoardCommentators(JsonData, 'Commentators');
						break;
					//Показать: Тренер
					case Action === 'ShowBoardTeamTrainer':
						showBoardTeamTrainer(JsonData, 'TeamTrainer');
						break;
					//Показать: Игрок
					case Action === 'ShowBoardPlayerTeam':
						showBoardPlayerTeam(JsonData, 'PlayerTeam');
						break;
					//Показать: Хоккеист, забивший гол
					case Action === 'ShowBoardGoalTop':
						showGoalTop(JsonData);
						break;
					case Action === 'ShowBoardPlayerGoal':
						if (typeof FS_BoardPlayerGoal === 'function') {
							showBoardPlayerGoal(JsonData, 'PlayerGoal');
						} else {
							pendingGoal = JsonData;
						}
						break;
					//Показать карточку оштрафованного игрока
					case Action === 'ShowBoardTeamPlayerEjection':
						if (typeof FS_BoardPlayerEjection === 'function') {
							showBoardPlayerEjection(JsonData, 'PlayerEjection');
						} else {
							pendingEjection = JsonData;
						}
						break;
					//Гол
					case Action === 'ShowBoardGoal':
						ShowBoardGoal(JsonData, 'Goal');
						break;
					//Гол2
					case Action === 'ShowBoardGoal2':
						ShowBoardGoal2(JsonData, 'Goal2');
						break;
					//Показать счёт в конце периода
					case Action === 'ShowBoardEndPeriod':
						showBoardEndPeriod(JsonData, 'EndPeriod');
						break;
					//Показать счёт в начале периода
					case Action === 'ShowBoardStartPeriod':
						showBoardStartPeriod(JsonData, 'StartPeriod');
						break;
					//Показать раздевалку команды
					case Action === 'ShowBoardTeamRoom':
						showBoardTeamRoom(JsonData, 'TeamRoom');
						break;
					//Показать команду без вратаря, 6 человек на поле
					case Action === 'ShowBoardEmptyNet':
						showBoardEmptyNet(JsonData, 'EmptyNet');
						break;
					//Показать Штрафной бросок (Пенальти)
					case Action === 'ShowBoardPenaltyShot':
						showBoardPenaltyShot(JsonData, 'PenaltyShot');
						break;
					//Показать Отложеный штраф
					case Action === 'ShowBoardDelayedPenalty':
						showBoardDelayedPenalty(JsonData, 'DelayedPenalty');
						break;
					//Показать 
					case Action === 'ShowBoardPullGoalie':
						showBoardPullGoalie(JsonData, 'PullGoalie');
						break;
					//Показать: Послематчевые буллиты от 1 до 3 бросков
					case Action === 'ShowBoardShootout':
						showBoardShootout(JsonData,'Shootout');
						break;
					//Обновить: Послематчевые буллиты
					case Action === 'ShowBoardShootoutUpdate':
						showBoardShootoutUpdate(JsonData, 'ShootoutUpdate');
						break;
					//Показать: Перерыв
					case Action === 'ShowBoardPause':
						showBoardPause(JsonData, 'Pause');
						break;
					//Показать: Финальный счёт
					case Action === 'ShowBoardFinalResultBottom':
						showBoardFinalResultBottom(JsonData, 'FinalResultBottom');
						break;
				}
			}
			
			if (debuging != false) {console.log('Необходимо обновить данные ');};

		};

		ws.onclose = function(e) {
			EventDB = [];
			if (debuging != false) {console.log('Socket is closed. Reconnect will be attempted in 1 second.', e.reason);};
			setTimeout(function() {
				connect();
			}, 1000);
		};

		ws.onerror = function(err) {
			if (debuging != false) {console.error('Socket encountered error: ', err.message, 'Closing socket');};
			ws.close();
		};
	}
	function showBoardTimer(JsonData,Action) {

		$("#root_boardTimer").html(FS_BoardTimer({
			'Timer':        '0  00:00'
		}));
		//setInterval(currentTime, 1);
		showBoardAnimation("Timer");
	}
	function Timer(EventDB) {
		let tempSec = '00';
		let tempMSec = '00';
		if (EventDB.Timer.Sec < 10) {
			tempSec = "0" + EventDB.Timer.Sec;
		}
		else {
			tempSec = EventDB.Timer.Sec;
		}
		if (EventDB.Timer.MSec == null) {
			tempMSec = '00';
		}
		else {
			tempMSec = EventDB.Timer.MSec;
		}
		
		if (boardOpen['Timer']) {
			const IDTimer   = document.getElementById('CountClassTime');
			if (IDTimer) { IDTimer.innerText = (EventDB.Timer.Min === 0 && EventDB.Timer.Type <= 1) ? EventDB.Period + " 0:" + tempSec + "." + tempMSec : EventDB.Period + '  ' + EventDB.Timer.Min + ":" + tempSec;}
		} else {
			const Timer =(EventDB.Timer.Min === 0 && EventDB.Timer.Type <= 1) ? "0:" + tempSec + "." + tempMSec : EventDB.Timer.Min + ":" + tempSec;
			const IDTimerPause   = document.getElementById('PauseIDTime');
			if (IDTimerPause) { IDTimerPause.innerText = Timer;}
			const IDTimerCount   = document.getElementById('CountClassTime');
			if (IDTimerCount) { IDTimerCount.innerText = Timer;}
		}
		return 1;
	}
	function Period(EventDB) {
		const IDPeriodZero   = document.getElementById('PeriodZero');
		const IDPeriodOne    = document.getElementById('PeriodOne');
		const IDPeriodTwo    = document.getElementById('PeriodTwo');
		const IDPeriodThree  = document.getElementById('PeriodThree');
		const IDPeriodOT     = document.getElementById('PeriodOT');
		const IDPeriodSO     = document.getElementById('PeriodSO');
		const IDWarmUp       = document.getElementById('CountClassWarmUp');
		if (IDWarmUp)      { IDWarmUp.className      = (EventDB.Period === 0 && EventDB.Timer.Type === 2) ? 'd-blockinline' : 'd-none';}
		if (IDPeriodZero)  { IDPeriodZero.className  =  EventDB.Period === 0 ? 'd-blockinline' : 'd-none';}
		if (IDPeriodOne)   { IDPeriodOne.className   =  EventDB.Period === 1 ? 'd-blockinline' : 'd-none';}
		if (IDPeriodTwo)   { IDPeriodTwo.className   =  EventDB.Period === 2 ? 'd-blockinline' : 'd-none';}
		if (IDPeriodThree) { IDPeriodThree.className =  EventDB.Period === 3 ? 'd-blockinline' : 'd-none';}
		if (IDPeriodOT)    { IDPeriodOT.className    =  EventDB.Period === 4 ? 'd-blockinline' : 'd-none';}
		if (IDPeriodSO)    { IDPeriodSO.className    =  EventDB.Period === 5 ? 'd-blockinline' : 'd-none';}
		return 1;
	}
	function TimerType(EventDB) {
		const IDPause        = document.getElementById('CountClassPause');
		const IDTimeOUTLeft  = document.getElementById('CountClassTimeOutLeft');
		const IDTimeOUTRight = document.getElementById('CountClassTimeOutRight');
		//Если перерыв, то показываем надпись "Перерыв"
		if (IDPause)  { IDPause.className   = (EventDB.Timer.Type === 2 && EventDB.Period !== 0) ? 'd-blockinline' : 'd-none';}
		// Тайм-аут: 3 = левая команда, 4 = Правая команда
		if (IDTimeOUTLeft)  { IDTimeOUTLeft.className  = EventDB.Timer.Type === 3 ? 'd-blockinline' : 'd-none';}
		if (IDTimeOUTRight)  { IDTimeOUTRight.className  = EventDB.Timer.Type === 4 ? 'd-blockinline' : 'd-none';}
		if (EventDB.Timer.Type == 3 || EventDB.Timer.Type == 4) {
			// на заставке ГОЛ делаем Таймаут
			$('.CountClassLayer_Goal').addClass("CountClassGoalAnimation");
			$('.CountClassLayer_TimeOut_Text').removeClass("d-none");
			$('.CountClassLayer_TimeOut_Text').addClass("d-block");
			if (EventDB.Timer.Type == 3) {
				$('#CountClassLayer_Goal_LeftLogo').addClass("CountClassGoalAnimation");
			}
			else {
				$('#CountClassLayer_Goal_RightLogo').addClass("CountClassGoalAnimation");
			}
			setTimeout(function() {
				$('.CountClassLayer_Goal').removeClass("CountClassGoalAnimation");
				$('.CountClassLayer_TimeOut_Text').removeClass("d-block");
				$('.CountClassLayer_TimeOut_Text').addClass("d-none");
				$('#CountClassLayer_Goal_LeftLogo').removeClass("CountClassGoalAnimation");
				$('#CountClassLayer_Goal_RightLogo').removeClass("CountClassGoalAnimation");
			}, 5000);
		}
		return 1;
	}
	function PowerPlay(EventDB) {
		const IDPause        = document.getElementById('CountClassPause');
		if (EventDB.PowerPlay.Left?.Line1?.Num > 0) {
			$(".CountClassDeletePlayerLeft>div:nth-child(1)>.Num").html(EventDB.PowerPlay.Left.Line1.Num);
			$(".CountClassDeletePlayerLeft>div:nth-child(1)>.Time" ).html(EventDB.PowerPlay.Left.Line1.Min + ":" + (EventDB.PowerPlay.Left.Line1.Sec < 10 ? '0'+EventDB.PowerPlay.Left.Line1.Sec : EventDB.PowerPlay.Left.Line1.Sec));
			$(".CountClassDeletePlayerLeft>div:nth-child(1)" ).removeClass("d-none");
			$(".CountClassDeletePlayerLeft>div:nth-child(1)" ).addClass("d-block");
		}
		if (EventDB.PowerPlay.Left?.Line2?.Num > 0) {
			$(".CountClassDeletePlayerLeft>div:nth-child(2)>.Num").html(EventDB.PowerPlay.Left.Line2.Num);
			$(".CountClassDeletePlayerLeft>div:nth-child(2)>.Time").html(EventDB.PowerPlay.Left.Line2.Min + ":" + (EventDB.PowerPlay.Left.Line2.Sec < 10 ? '0'+EventDB.PowerPlay.Left.Line2.Sec : EventDB.PowerPlay.Left.Line2.Sec));
			$(".CountClassDeletePlayerLeft>div:nth-child(2)").removeClass("d-none");
			$(".CountClassDeletePlayerLeft>div:nth-child(2)").addClass("d-block");
		}
		if (EventDB.PowerPlay.Right?.Line1?.Num > 0) {
			$(".CountClassDeletePlayerRight>div:nth-child(1)>.Num").html(EventDB.PowerPlay.Right.Line1.Num);
			$(".CountClassDeletePlayerRight>div:nth-child(1)>.Time").html(EventDB.PowerPlay.Right.Line1.Min + ":" + (EventDB.PowerPlay.Right.Line1.Sec < 10 ? '0'+EventDB.PowerPlay.Right.Line1.Sec : EventDB.PowerPlay.Right.Line1.Sec));
			$(".CountClassDeletePlayerRight>div:nth-child(1)").removeClass("d-none");
			$(".CountClassDeletePlayerRight>div:nth-child(1)").addClass("d-block");
		}
		if (EventDB.PowerPlay.Right?.Line2?.Num > 0) {
			$(".CountClassDeletePlayerRight>div:nth-child(2)>.Num").html(EventDB.PowerPlay.Right.Line2.Num);
			$(".CountClassDeletePlayerRight>div:nth-child(2)>.Time").html(EventDB.PowerPlay.Right.Line2.Min + ":" + (EventDB.PowerPlay.Right.Line2.Sec < 10 ? '0'+EventDB.PowerPlay.Right.Line2.Sec : EventDB.PowerPlay.Right.Line2.Sec));
			$(".CountClassDeletePlayerRight>div:nth-child(2)").removeClass("d-none");
			$(".CountClassDeletePlayerRight>div:nth-child(2)").addClass("d-block");
		}
		
		for (const Colum of ['Left','Right']) {
			let NewCol = EventDB['PowerPlay'][Colum];
			let OldCol = EventDBLocal['PowerPlay'][Colum];
			for (const Line of ['Line1','Line2']) {
				let NewValue = NewCol[Line];
				let OldValue = OldCol[Line];
				// Добавляем информацию об удаленном игроке
				if (NewValue?.Num > 0 && OldValue.Num == 0) {
					console.info('Add ');
					//Задаем номер удаленного игрока
					$("#DeletePlayer" + Colum + Line + "Number").html(NewValue.Num);
					//Задаем время удаления игрока
					$("#DeletePlayer" + Colum + Line + "Time" ).html(NewValue.Min + ":" + (NewValue.Sec < 10 ? '0'+NewValue.Sec : NewValue.Sec));
					// Наибольшее время удаления левая и правая команда
					$("#DeletePlayer" + Colum +"Time").html(NewCol['Min'] + ":" + (NewCol['Sec'] < 10 ? '0'+NewCol['Sec'] : NewCol['Sec']));
					// Наибольшее время удаления всех
					$("#DeletePlayerOneLineTime").html(EventDB['PowerPlay']['OneLine']['Min'] + ":" + (EventDB['PowerPlay']['OneLine']['Sec'] < 10 ? '0'+EventDB['PowerPlay']['OneLine']['Sec'] : EventDB['PowerPlay']['OneLine']['Sec']));
					
					// Показываем блок линии
					$("#DeletePlayer" + Colum + Line + "Block" ).removeClass("d-none");
					$("#DeletePlayer" + Colum + Line + "Block" ).addClass("d-block");
					// Если это первый удалённый
					if (Line == 'Line1') {
						$("#DeletePlayer" + Colum +"Block" ).removeClass("d-none");
						$("#DeletePlayer" + Colum +"Block" ).addClass("d-block");
					}
				}
				// Удаляем информацию об удаленном игроке
				else if (NewValue?.Num == 0 && OldValue.Num > 0) {
					// Скрываем блок линии
					$("#DeletePlayer" + Colum + Line + "Block" ).removeClass("d-block");
					$("#DeletePlayer" + Colum + Line + "Block" ).addClass("d-none");

					// Если это последний удалённый для каждой команды
					if (Line == 'Line1') {
						$("#DeletePlayer" + Colum +"Block" ).removeClass("d-block");
						$("#DeletePlayer" + Colum +"Block" ).addClass("d-none");
					}
				}
				// Обновляем информацию об удаленном игроке
				else if (NewValue?.Num != OldValue.Num || NewValue?.Min != OldValue.Min || NewValue?.Sec != OldValue.Sec) {
					//Задаем номер удаленного игрока
					$("#DeletePlayer" + Colum + Line + "Number").html(NewValue.Num);
					//Задаем время удаления игрока
					$("#DeletePlayer" + Colum + Line + "Time" ).html(NewValue.Min + ":" + (NewValue.Sec < 10 ? '0'+NewValue.Sec : NewValue.Sec));
					// Наибольшее время удаления левая и правая команда
					$("#DeletePlayer" + Colum +"Time").html(NewCol['Min'] + ":" + (NewCol['Sec'] < 10 ? '0'+NewCol['Sec'] : NewCol['Sec']));
					// Наибольшее время удаления всех
					$("#DeletePlayerOneLineTime").html(EventDB['PowerPlay']['OneLine']['Min'] + ":" + (EventDB['PowerPlay']['OneLine']['Sec'] < 10 ? '0'+EventDB['PowerPlay']['OneLine']['Sec'] : EventDB['PowerPlay']['OneLine']['Sec']));
				}
			}
		}
		const IDDeletePlayerOneLine = document.getElementById('DeletePlayerOneLineBlock');
		// Скрываем блок всех удаленных
		if (EventDB['PowerPlay']['Left']['Line1']['Num'] == 0 && EventDB['PowerPlay']['Right']['Line1']['Num'] == 0) {
			const hasClass = IDDeletePlayerOneLine?.classList.contains('PowerPlayShow') ?? false;
			if (hasClass) {
				$("#DeletePlayerOneLineBlock" ).removeClass("PowerPlayShow");
				$("#DeletePlayerOneLineBlock" ).addClass("PowerPlayHide");
				console.info('Del PowerPlay');
			}
			else {
				console.info('PowerPlay not active');
			}
		}
		// Показываем блок всех удаленных (Add)
		else if (EventDB['PowerPlay']['Left']['Line1']['Num'] == 0 && EventDB['PowerPlay']['Right']['Line1']['Num'] > 0) {
			const PowerPlayShowClass = IDDeletePlayerOneLine?.classList.contains('PowerPlayShow') ?? false;
			const PowerPlayHideClass = IDDeletePlayerOneLine?.classList.contains('PowerPlayHide') ?? false;
			if (!PowerPlayShowClass || PowerPlayHideClass) {
				$("#DeletePlayerOneLineBlock" ).removeClass("PowerPlayHide");
				$("#DeletePlayerOneLineBlock" ).addClass("PowerPlayShow");
				console.info('Add PowerPlay');
			}
			else {
				console.info('PowerPlay active');
			}
		}
		else if (EventDB['PowerPlay']['Left']['Line1']['Num'] > 0  && EventDB['PowerPlay']['Right']['Line1']['Num'] == 0) {
			const PowerPlayShowClass = IDDeletePlayerOneLine?.classList.contains('PowerPlayShow') ?? false;
			const PowerPlayHideClass = IDDeletePlayerOneLine?.classList.contains('PowerPlayHide') ?? false;
			if (!PowerPlayShowClass || PowerPlayHideClass) {
				$("#DeletePlayerOneLineBlock" ).removeClass("PowerPlayHide");
				$("#DeletePlayerOneLineBlock" ).addClass("PowerPlayShow");
				console.info('Update 1 PowerPlay');
			}
			else {
				console.info('PowerPlay active2');
			}
		}
		else if (EventDB['PowerPlay']['Left']['Line1']['Num'] > 0  && EventDB['PowerPlay']['Right']['Line1']['Num'] > 0) {
			const PowerPlayShowClass = IDDeletePlayerOneLine?.classList.contains('PowerPlayShow') ?? false;
			const PowerPlayHideClass = IDDeletePlayerOneLine?.classList.contains('PowerPlayHide') ?? false;
			if (!PowerPlayShowClass || PowerPlayHideClass) {
				$("#DeletePlayerOneLineBlock" ).removeClass("PowerPlayHide");
				$("#DeletePlayerOneLineBlock" ).addClass("PowerPlayShow");
				console.info('Update 1 PowerPlay');
			}
			else {
				console.info('PowerPlay active3');
			}
		}

		// Выделяем Правую команду
		if (EventDB['PowerPlay']['Left']['Count'] > 0 && EventDB['PowerPlay']['Right']['Count'] == 0) {
			$(".CountClassLinePlayerRight").addClass("select");
			$("#CountClassCountPowerPlayScores_Text_PowerPlay").removeClass("d-none");
			$("#CountClassCountPowerPlayScores_Text_PowerPlay").addClass("d-block");
			$("#CountClassCountPowerPlayScores_Text_Both").removeClass("d-block");
			$("#CountClassCountPowerPlayScores_Text_Both").addClass("d-none");
		}
		// Выделяем Левую команду
		else if (EventDB['PowerPlay']['Left']['Count'] == 0 && EventDB['PowerPlay']['Right']['Count'] > 0) {
			$(".CountClassLinePlayerLeft").addClass("select");
			$("#CountClassCountPowerPlayScores_Text_PowerPlay").removeClass("d-none");
			$("#CountClassCountPowerPlayScores_Text_PowerPlay").addClass("d-block");
			$("#CountClassCountPowerPlayScores_Text_Both").removeClass("d-block");
			$("#CountClassCountPowerPlayScores_Text_Both").addClass("d-none");
		}
		else if (EventDB['PowerPlay']['Left']['Count'] > 0 && EventDB['PowerPlay']['Right']['Count'] > 0) {
			$(".CountClassLinePlayerLeft").removeClass("select");
			$(".CountClassLinePlayerRight").removeClass("select");
			if (EventDB['PowerPlay']['Left']['Count'] > 0 && EventDB['PowerPlay']['Right']['Count'] > 0) {
				$("#CountClassCountPowerPlayScores_Text_PowerPlay").removeClass("d-block");
				$("#CountClassCountPowerPlayScores_Text_PowerPlay").addClass("d-none");
				$("#CountClassCountPowerPlayScores_Text_Left").html((5-EventDB['PowerPlay']['Left']['Count']));
				$("#CountClassCountPowerPlayScores_Text_Right").html((5-EventDB['PowerPlay']['Right']['Count']));
				$("#CountClassCountPowerPlayScores_Text_Both").removeClass("d-none");
				$("#CountClassCountPowerPlayScores_Text_Both").addClass("d-block");
			}
		}
		else {
			$(".CountClassLinePlayerLeft").removeClass("select");
			$(".CountClassLinePlayerRight").removeClass("select");
		}
		return 1;
	};
	function showBoardCount(JsonData,Action) {
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action] || (!boardOpen[Action] && JsonData.dAction == 'UpdateBoardCount')) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};


		const element = document.getElementById('root_board' + Action);
		if (element) {
			element.innerHTML = FS_BoardCount({
				'CountPlayerLeft':      JsonData.EventDB.Score.Left,
				'CountPlayerRight':     JsonData.EventDB.Score.Right,
				'PlayerLeftShortName':  JsonData.EventDB.PlayerLeft.ShortName,
				'PlayerLeftFullName' :  JsonData.EventDB.PlayerLeft.FullName,
				'PlayerLeftPlace':      JsonData.EventDB.PlayerRight.Place,
				'PlayerRightShortName': JsonData.EventDB.PlayerRight.ShortName,
				'PlayerRightFullName':  JsonData.EventDB.PlayerRight.FullName,
				'PlayerRightPlace':     JsonData.EventDB.PlayerRight.Place,
				'Timer':                '00:00.0',
			});
		}
		const PlayerLeftLogo = document.getElementById("CountClassPlayerLeftLogo");
		const PlayerRightLogo = document.getElementById("CountClassPlayerRightLogo");
		const GoalPlayerLeftLogo = document.getElementById("CountClassLayer_Goal_LeftLogo");
		const GoalPlayerRightLogo = document.getElementById("CountClassLayer_Goal_RightLogo");
		if (PlayerLeftLogo)      {PlayerLeftLogo.style.backgroundImage = `url('LogoTeamLocal/${JsonData.EventDB.PlayerLeft.Logo}.png')`;}
		if (PlayerRightLogo)     {PlayerRightLogo.style.backgroundImage = `url('LogoTeamLocal/${JsonData.EventDB.PlayerRight.Logo}.png')`;}
		if (GoalPlayerLeftLogo)  { GoalPlayerLeftLogo.style.backgroundImage = `url('LogoTeamLocal/${JsonData.EventDB.PlayerLeft.Logo}.png')`;}
		if (GoalPlayerRightLogo) { GoalPlayerRightLogo.style.backgroundImage = `url('LogoTeamLocal/${JsonData.EventDB.PlayerRight.Logo}.png')`;}

		Timer(JsonData.EventDB);
		Period(JsonData.EventDB);
		TimerType(JsonData.EventDB);
		PowerPlay(JsonData.EventDB);

		showBoardAnimation(Action);
	}
	function showBoardLogo1(JsonData, Action) {
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};
		
		$("#root_boardLogo1").html(FS_BoardLogo1());
		$("#boardLogo1").css('background-image',"url('LogoPlaceLocal/" + JsonData.Logo + ".png')");
		showBoardAnimation(Action);
	}
	function showBoardStart(JsonData,Action) {
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};
		const element = document.getElementById('root_board' + Action);
		if (element) {
			element.innerHTML = FS_BoardStart({
				'PlayerLeftName':   JsonData.EventDB.PlayerLeft.FullName,
				'PlayerLeftPlace':  JsonData.EventDB.PlayerLeft.Place,
				'PlayerLeftIcon':   JsonData.EventDB.PlayerLeft.Logo,
				'PlayerRightName':  JsonData.EventDB.PlayerRight.FullName,
				'PlayerRightPlace': JsonData.EventDB.PlayerRight.Place,
				'PlayerRightIcon':  JsonData.EventDB.PlayerRight.Logo,
				'GameName':         JsonData.EventDB.GameName.FullName,
				'GameDate':         JsonData.EventDB.GameDate,
				'GameTime':         JsonData.EventDB.GameTime,
				'GamePlace':        JsonData.EventDB.GamePlace.FullName,
				'GameCity':         JsonData.EventDB.GamePlace.Place,
			});
		}
		const PlayerLeftLogo = document.getElementById("TeamLeftLogo");
		if (PlayerLeftLogo) {
			PlayerLeftLogo.style.backgroundImage = `url('LogoTeamLocal/${JsonData.EventDB.PlayerLeft.Logo}.png')`;
		}
		const PlayerRightLogo = document.getElementById("TeamRightLogo");
		if (PlayerRightLogo) {
			PlayerRightLogo.style.backgroundImage = `url('LogoTeamLocal/${JsonData.EventDB.PlayerRight.Logo}.png')`;
		}
		showBoardAnimation(Action);
	}
	function showBoardTeamRoster(JsonData,Action) {
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};
		const PlayerTemp = {
			Napadenie: [],
			Security: [],
			Vratari: []
		};

		const players = JsonData?.Team?.Players;

		if (Array.isArray(players)) {
			for (const value of players) {
				if (value.Enable == 1) {
					if (value.Role === "FF") {
						PlayerTemp.Napadenie.push(value);
					} else if (value.Role === "DD") {
						PlayerTemp.Security.push(value);
					} else if (value.Role === "GT") {
						PlayerTemp.Vratari.push(value);
					}
				}
			}
		}
		let PlayerVratari = "<table>";
		let CountVratari = 1;
		PlayerTemp.Vratari.forEach(function(Value){
			if (Value.Enable == 1 && CountVratari <= 2) {
				PlayerVratari += "<tr><td>" + Value.Key + "</td><td>" + Value.FullName + "</td></tr>";
			}
			CountVratari++;
		});
		var PlayerSecurity = "<table>";
		let CountSecurity = 1;
		PlayerTemp.Security.forEach(function(Value){
			if (Value.Enable == 1 && CountSecurity <= 8) {
				PlayerSecurity += "<tr><td>" + Value.Key + "</td><td>" + Value.FullName + "</td></tr>";
				CountSecurity++;
			}
		});
		var PlayerNapadenie = "<table>";
		let CountNapadenie = 1;
		PlayerTemp.Napadenie.forEach(function(Value){
			if (Value.Enable == 1 && CountNapadenie <= 13) {
				PlayerNapadenie += "<tr><td>" + Value.Key + "</td><td>" + Value.FullName + "</td></tr>";
				CountNapadenie++;
			}
		});
		const element = document.getElementById('root_board' + Action);
		if (element) {
			element.innerHTML = FS_BoardTeamRoster({
				'TeamFullName'     : JsonData?.Team?.FullName,
				'TeamPlace'        : JsonData?.Team?.Place,
				'TeamMiddleLet'    : JsonData?.Team?.MiddleLet,
				'TeamBoss'         : JsonData?.Team?.Boss,
				'TeamTrainer'      : JsonData?.Team?.Trainer,
				'TeamAdministrator': JsonData?.Team?.Administrator,
				'TeamVratari'      : PlayerVratari + '</table>',
				'TeamSecurity'     : PlayerSecurity + '</table>',
				'TeamNapadenie'    : PlayerNapadenie + '</table>',
			});
		}
		const TeamLeftLogo = document.getElementById("TeamLeftLogo");
		if (TeamLeftLogo) {
			TeamLeftLogo.style.backgroundImage = `url('LogoTeamLocal/${JsonData.Team.Logo}.png')`;
		}
		showBoardAnimation(Action);
	}
	function showBoardStart5Player(JsonData,Action) {
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};
		const tempStart5 = {
			LF: { Number: "0", FullName: "", Photo: "" },
			RF: { Number: "0", FullName: "", Photo: "" },
			CF: { Number: "0", FullName: "", Photo: "" },
			LD: { Number: "0", FullName: "", Photo: "" },
			RD: { Number: "0", FullName: "", Photo: "" },
			GT: { Number: "0", FullName: "", Photo: "" }
		};

		const positionArray = ["LF", "RF", "CF", "GT", "LD", "RD"];

		if (Array.isArray(JsonData.Team.Players)) {
			for (const value of JsonData.Team.Players) {
				if (value.Enable == 1 && value.Start5 == 1 && positionArray.includes(value.Position)) {
				tempStart5[value.Position].Number = value.Key;
				tempStart5[value.Position].FullName = value.FullName;
				tempStart5[value.Position].Photo =
					value.Photo === "" ? "PHOTO_DEFAULT" : value.Photo;
				}
			}
		}
		$("#root_boardStart5Player").html(FS_BoardStart5Player({
			'FullName'   : JsonData.Team.FullName,
			'Place'   : JsonData.Team.Place,
			'TeamPlayer-LF-Number' : tempStart5.LF.Number,
			'TeamPlayer-LF-FullName' : tempStart5.LF.FullName,
			'TeamPlayer-RF-Number' : tempStart5.RF.Number,
			'TeamPlayer-RF-FullName' : tempStart5.RF.FullName,
			'TeamPlayer-CF-Number' : tempStart5.CF.Number,
			'TeamPlayer-CF-FullName' : tempStart5.CF.FullName,
			'TeamPlayer-RD-Number' : tempStart5.RD.Number,
			'TeamPlayer-RD-FullName' : tempStart5.RD.FullName,
			'TeamPlayer-LD-Number' : tempStart5.LD.Number,
			'TeamPlayer-LD-FullName' : tempStart5.LD.FullName,
			'TeamPlayer-GT-Number' : tempStart5.GT.Number,
			'TeamPlayer-GT-FullName' : tempStart5.GT.FullName,
		}));	
		const TeamLeftLogo = document.getElementById("TeamLeftLogo");
		if (TeamLeftLogo) {
			TeamLeftLogo.style.backgroundImage = `url('LogoTeamLocal/${JsonData.Team.Logo}.png')`;
		}
		showBoardAnimation(Action);
	}
	function showBoardStart5LeftAndRight(JsonData,Action) {
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};
		const tempStart5LeftAndRight = {};
		const positions = ['LF', 'RF', 'CF', 'GT', 'LD', 'RD'];

		for (const teamPosition of ['Left', 'Right']) {
			const player = JsonData.EventDB[`Player${teamPosition}`];

			tempStart5LeftAndRight[teamPosition] = {
				Logo: player.Logo,
				FullName: player.FullName,
				Place: player.Place,
				LF: { Number: '0', FullName: 'Пусто' },
				RF: { Number: '0', FullName: 'Пусто' },
				CF: { Number: '0', FullName: 'Пусто' },
				LD: { Number: '0', FullName: 'Пусто' },
				RD: { Number: '0', FullName: 'Пусто' },
				GT: { Number: '0', FullName: 'Пусто' },
			};

			if (Array.isArray(player.Players)) {
				for (const value of player.Players) {
					if (Number(value.Enable) == 1 && Number(value.Start5) == 1 &&
						positions.includes(value.Position)) {
						tempStart5LeftAndRight[teamPosition][value.Position] = {
							Number: value.Key,
							FullName: value.FullName,
						};
					}
				}
			}
		}
		const element = document.getElementById('root_board' + Action);
		if (element) {
			element.innerHTML = FS_BoardStart5LeftAndRight({
				'TeamLeft-LF-Number' : tempStart5LeftAndRight.Left.LF.Number,
				'TeamLeft-LF-FullName' : tempStart5LeftAndRight.Left.LF.FullName,
				'TeamLeft-RF-Number' : tempStart5LeftAndRight.Left.RF.Number,
				'TeamLeft-RF-FullName' : tempStart5LeftAndRight.Left.RF.FullName,
				'TeamLeft-CF-Number' : tempStart5LeftAndRight.Left.CF.Number,
				'TeamLeft-CF-FullName' : tempStart5LeftAndRight.Left.CF.FullName,
				'TeamLeft-RD-Number' : tempStart5LeftAndRight.Left.RD.Number,
				'TeamLeft-RD-FullName' : tempStart5LeftAndRight.Left.RD.FullName,
				'TeamLeft-LD-Number' : tempStart5LeftAndRight.Left.LD.Number,
				'TeamLeft-LD-FullName' : tempStart5LeftAndRight.Left.LD.FullName,
				'TeamLeft-GT-Number' : tempStart5LeftAndRight.Left.GT.Number,
				'TeamLeft-GT-FullName' : tempStart5LeftAndRight.Left.GT.FullName,
				'TeamRight-LF-Number' : tempStart5LeftAndRight.Right.LF.Number,
				'TeamRight-LF-FullName' : tempStart5LeftAndRight.Right.LF.FullName,
				'TeamRight-RF-Number' : tempStart5LeftAndRight.Right.RF.Number,
				'TeamRight-RF-FullName' : tempStart5LeftAndRight.Right.RF.FullName,
				'TeamRight-CF-Number' : tempStart5LeftAndRight.Right.CF.Number,
				'TeamRight-CF-FullName' : tempStart5LeftAndRight.Right.CF.FullName,
				'TeamRight-RD-Number' : tempStart5LeftAndRight.Right.RD.Number,
				'TeamRight-RD-FullName' : tempStart5LeftAndRight.Right.RD.FullName,
				'TeamRight-LD-Number' : tempStart5LeftAndRight.Right.LD.Number,
				'TeamRight-LD-FullName' : tempStart5LeftAndRight.Right.LD.FullName,
				'TeamRight-GT-Number' : tempStart5LeftAndRight.Right.GT.Number,
				'TeamRight-GT-FullName' : tempStart5LeftAndRight.Right.GT.FullName,
			});
		}
		const PlayerLeftLogo = document.getElementById("TeamLeftLogo");
		if (PlayerLeftLogo) {
			PlayerLeftLogo.style.backgroundImage = `url('LogoTeamLocal/${tempStart5LeftAndRight.Left.Logo}.png')`;
		}
		const PlayerRightLogo = document.getElementById("TeamRightLogo");
		if (PlayerRightLogo) {
			PlayerRightLogo.style.backgroundImage = `url('LogoTeamLocal/${tempStart5LeftAndRight.Right.Logo}.png')`;
		}
		showBoardAnimation(Action);
	}
	function showBoardWelcome(JsonData,Action) {
		let WeatherDB = JsonData.EventDB.GameWeather;
		let ArenaDB = JsonData.EventDB.GamePlace;
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};
		var today = new Date();
		var time = ((today.getHours() < 10)?"0":"") + today.getHours() + ":" + ((today.getMinutes() < 10)?"0":"") + today.getMinutes();
		var date = ((today.getDate() < 10)?"0":"") + today.getDate()+'.'+(((today.getMonth()+1) < 10)?"0":"")+(today.getMonth()+1)+'.'+today.getFullYear();

		var Weather = "z";
		// Ясно
		if (WeatherDB.Cloudiness == 0) {
			Weather = "d";
		}
		// Малооблачно
		else if (WeatherDB.Cloudiness == 1) {
			Weather = "d_c" + WeatherDB.Cloudiness;
		}
		// Облачно
		else if (WeatherDB.Cloudiness == 2) {
			Weather = "d_c" + WeatherDB.Cloudiness;
		}
		// Пасмурно
		else if (WeatherDB.Cloudiness == 3) {
			Weather = "c" + WeatherDB.Cloudiness;
		}

		if (WeatherDB.Cloudiness >= 1) {

			if (WeatherDB.PrecipitationType == 1) {
				Weather = Weather + "_r";
			}
			else if (WeatherDB.PrecipitationType == 2) {
				Weather = Weather + "_s";
			}
			else if (WeatherDB.PrecipitationType == 3) {
				Weather = Weather + "_rs";
			}
			if (WeatherDB.PrecipitationType > 0 && WeatherDB.PrecipitationIntensity > 0) {
				Weather = Weather + WeatherDB.PrecipitationIntensity;
			}
		}
		else {
			// GameWeatherPrecipitationIntensity disable
		}
		if (WeatherDB.Storm == 1) {
			Weather = Weather + "_st";
		}
		const element = document.getElementById('root_board' + Action);
		if (element) {
			element.innerHTML = FS_BoardWelcome({
				'ArenaName':   ArenaDB.FullNameOneLine,
				'Place':       ArenaDB.Place,
				'Date':        date,
				'LocalTime':   time,
				'Weather':     Weather,
				'Temperature': WeatherDB.Temperature,
			});
		}
		const elementTime = document.getElementById('LocalTime');
		if (elementTime) {
			timerWelcome = setInterval(function() {
				let today = new Date();
				let time = ((today.getHours() < 10)?"0":"") + today.getHours() + ":" + ((today.getMinutes() < 10)?"0":"") + today.getMinutes();
				elementTime.innerHTML = time;
			}, 1000);
		}
		showBoardAnimation(Action);
	}
	function showBoardJudges(JsonData,Action) {
		let JudgeFirst = JsonData.EventDB.JudgeFirst;
		let JudgeSecond = JsonData.EventDB.JudgeSecond;
		let JudgeThird = JsonData.EventDB.JudgeThird;
		let JudgeFourth = JsonData.EventDB.JudgeFourth;
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};
		if (!boardOpen[Action]) {
			const element = document.getElementById('root_board' + Action);
			if (element) {
				element.innerHTML = FS_BoardJudges({
					'JudgeFirst-Number':  JudgeFirst.Number,
					'JudgeFirst-FullName':  JudgeFirst.FullName,
					'JudgeSecond-Number': JudgeSecond.Number,
					'JudgeSecond-FullName': JudgeSecond.FullName,
					'JudgeThird-Number':  JudgeThird.Number,
					'JudgeThird-FullName':  JudgeThird.FullName,
					'JudgeFourth-Number': JudgeFourth.Number,
					'JudgeFourth-FullName': JudgeFourth.FullName
				});
			}
			if (JudgeThird.UID == "") {
				$('.JudgesClassLines').addClass("JudgesClassLinesHide");
				$('.JudgesClassBoss').addClass("JudgesClassBossOne");
				
			}
			if (JudgeFourth.UID == "") {
				//$('.JudgesClassLinesTitle').html("Линейный судья");
				$('.JudgesClassFourth').addClass("JudgesClassLinesHide");
			}
			else {
				//$('.JudgesClassLinesTitle').html("Линейные судьи");
			}

			if (JudgeSecond.UID == "") {
				//$('.JudgesClassBossTitle').html("Главный судья");
				$('.JudgesClassSecond').addClass("JudgesClassLinesHide");
			}
			else {
				//$('.JudgesClassBossTitle').html("Главные судьи");
			}
			showBoardAnimation(Action);
		}
	}
	function showBoardCommentators(JsonData,Action) {
		let DB = JsonData.EventDB.Commentators;
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};
		if (DB[2] == null) {
			DB[2] = {
				'FullName': ''
			};
		}
		const element = document.getElementById('root_board' + Action);
		if (element) {
			element.innerHTML = FS_BoardCommentators({
				'CommentatorFirst':  DB[1]['FullName'],
				'CommentatorSecond': DB[2]['FullName']
			});
		}
		if (DB[2]['FullName'] != "") {
			$('#Commentators_One').addClass("d-none");
			$('#Commentators_Two').removeClass("d-none");
		}
		else {
			$('#Commentators_One').removeClass("d-none");
			$('#Commentators_Two').addClass("d-none");
		}
		showBoardAnimation(Action);
	}
	function ShowBoardGoal(JsonData,Action) {
		let DB = JsonData.TeamPosition;
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (debuging != false) {console.log('Action: Show Goal');};
		$('.CountClassLayer_Goal').addClass("CountClassGoalAnimation");
		$('.CountClassLayer_Goal_Text').removeClass("d-none");
		$('.CountClassLayer_Goal_Text').addClass("d-block");
		if (DB == 'Left') {
			$('#CountClassLayer_Goal_LeftLogo').addClass("CountClassGoalAnimation");
		}
		else {
			$('#CountClassLayer_Goal_RightLogo').addClass("CountClassGoalAnimation");
		}
		setTimeout(function() {
			$('.CountClassLayer_Goal').removeClass("CountClassGoalAnimation");
			$('.CountClassLayer_Goal_Text').removeClass("d-block");
			$('.CountClassLayer_Goal_Text').addClass("d-none");
			$('#CountClassLayer_Goal_LeftLogo').removeClass("CountClassGoalAnimation");
			$('#CountClassLayer_Goal_RightLogo').removeClass("CountClassGoalAnimation");
		}, 5000);
	}
	function ShowBoardGoal2(JsonData,Action) {
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (debuging != false) {console.log('Action: Show Goal');};
		$('#root_board' + Action).html(FS_BoardGoal2());
		$("#Goal2ClassLayer_Logo").css('background-image',"url('LogoTeamLocal/" + JsonData.Logo + ".png')");
		showBoardAnimation(Action);
	}
	function showBoardTeamTrainer(JsonData,Action) {
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};

		$('#root_board' + Action).html(FS_BoardTeamTrainer({
			'Title':    JsonData.TrainerTitle,
			'FullName': JsonData.TrainerFullName
		}));
		$("#TeamLogo").css('background-image',"url('LogoTeamLocal/" + JsonData.Team.Logo + ".png')");
		showBoardAnimation(Action);
	}
	function showBoardPlayerTeam(JsonData,Action) {
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};

		$('#root_board' + Action).html(FS_BoardPlayerTeam({
			'Number':  JsonData.Value.Key,
			'ShortName':  JsonData.Value.ShortName,
			'FullName': JsonData.Value.FullName,
			'Role': RolePlayer[JsonData.Value.Role],
			'RoleEN': RolePlayer_en[JsonData.Value.Role],
			'Position': JsonData.Value.Position
		}));
		$("#PlayerTeamPhoto").css('background-image',"url('PhotoPlayersLocal/" + JsonData.Value.Photo + ".png')");
		$("#TeamLogo").css('background-image',"url('LogoTeamLocal/" + JsonData.Value.TeamLogo + ".png')");
		showBoardAnimation(Action);
	}
	function showBoardPlayerGoal(JsonData,Action) {
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};

		$('#root_board' + Action).html(FS_BoardPlayerGoal({
			'Number':  JsonData.Value.Key,
			'ShortName':  JsonData.Value.ShortName,
			'FullName': JsonData.Value.FullName,
			'Role': RolePlayer[JsonData.Value.Role],
			'RoleEN': RolePlayer_en[JsonData.Value.Role],
			'Position': JsonData.Value.Position
		}));
		$('#root_boardPlayerGoal #PlayerTeamPhoto').css('background-image',"url('PhotoPlayersLocal/" + JsonData.Value.Photo + ".png')");
		$('#root_boardPlayerGoal #TeamLogo').css('background-image',"url('LogoTeamLocal/" + JsonData.Value.TeamLogo + ".png')");
		showBoardAnimation(Action);
	}
	function showBoardPlayerEjection(JsonData,Action) {
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};

		$('#root_board' + Action).html(FS_BoardPlayerEjection({
			'PenaltyTime': JsonData.Value.PenaltyTime,
			'Photo': JsonData.Value.Photo,
			'Number':  JsonData.Value.Key,
			'ShortName':  JsonData.Value.ShortName,
			'FullName': JsonData.Value.FullName,
			'Role': RolePlayer[JsonData.Value.Role],
			'RoleEN': RolePlayer_en[JsonData.Value.Role],
			'Position': JsonData.Value.Position
		}));
		const root = $('#root_board' + Action);
		if (JsonData.Value.Photo) {
			root.find('[id="PlayerTeamPhoto"]').css('background-image',"url('PhotoPlayersLocal/" + JsonData.Value.Photo + ".png')");
		}
		root.find('[id="TeamLogo"]').css('background-image',"url('LogoTeamLocal/" + JsonData.Value.TeamLogo + ".png')");
		showBoardAnimation(Action);
	}
	function showBoardTeamRoom(JsonData,Action) {
		let TeamDB = JsonData.Team;
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};

		const element = document.getElementById('root_board' + Action);
		if (element) {
			element.innerHTML = FS_BoardTeamRoom({
				'TeamName':  JsonData.Team.FullName
			});
		}
		const PlayerLeftLogo = document.getElementById("TeamRoomLogo");
		if (PlayerLeftLogo) {
			PlayerLeftLogo.style.backgroundImage = `url('LogoTeamLocal/${JsonData.Team.Logo}.png')`;
		}
		showBoardAnimation(Action);
	}
	function showBoardShootout(JsonData,Action) {
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action] || (!boardOpen[Action] && JsonData.dAction == 'UpdateBoardShootout')) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};
		
		let tempShot = "";
		if (JsonData.dAction != 'UpdateBoardShootout') {
			let tempCount = 1;
			if (JsonData.Shootout.Round <= JsonData.Shootout.Mode) {
				tempCount = JsonData.Shootout.Mode;
			}

			for (let i = 1; i <= tempCount; i++) {
				tempShot += FS_BoardShootoutShot({
					'ShotCount':  JsonData.Shootout.Round <= JsonData.Shootout.Mode ? i : JsonData.Shootout.Round,
					'ShotCountID': JsonData.Shootout.Round <= JsonData.Shootout.Mode ? 'ShootoutShot_Count_' + i : 'ShootoutShot_Count',
					'Shot_Left_Hit': "d-none",
					'Shot_Left_Past': "d-none",
					'Shot_Left_Empty': "",
					'Shot_Right_Hit': "d-none",
					'Shot_Right_Past': "d-none",
					'Shot_Right_Empty': ""
				});
			}

			$("#root_boardShootout_1_3").html(FS_BoardShootout_1_3({
				'TeamLeftShortName':  JsonData.Left.ShortName,
				'TeamRightShortName': JsonData.Right.ShortName,
				'Shot': tempShot
			}));

			$("#ShootoutTeamLeftLogo").css('background-image',"url('LogoTeamLocal/" + JsonData.Left.Logo + ".png')");
			$("#ShootoutTeamRightLogo").css('background-image',"url('LogoTeamLocal/" + JsonData.Right.Logo + ".png')");
			
		}

		showBoardShootoutUpdate(JsonData,Action);

		if (JsonData.dAction != 'UpdateBoardShootout') {
			showBoardAnimation(Action);
		}
	}
	function showBoardShootoutUpdate(JsonData,Action) {
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};

		console.log(JsonData);
		let tempCountStart = 1;
		let tempCountEnd = 1;
		if (JsonData.Shootout.Round <= JsonData.Shootout.Mode) {
			tempCountStart = 1;
			tempCountEnd = JsonData.Shootout.Mode;
		}
		else {
			tempCountStart = JsonData.Shootout.Round;
			tempCountEnd = JsonData.Shootout.Round;
			document.getElementById('ShootoutShot_Count').textContent = JsonData.Shootout.Round;
		}

		for (let i = tempCountStart; i <= tempCountEnd; i++) {
			let line = i-1;
			console.log(i + " " + JsonData.Shootout.Left[line] + " " + JsonData.Shootout.Right[line]);
			document.getElementById(`ShootoutShot_${i}_Left_Hit`).className = (JsonData.Shootout?.Left && JsonData.Shootout.Left[line] == 1) ? "" : "d-none";
			document.getElementById(`ShootoutShot_${i}_Left_Past`).className = (JsonData.Shootout?.Left && JsonData.Shootout.Left[line] == 0) ? "" : "d-none";
			document.getElementById(`ShootoutShot_${i}_Left_Empty`).className = JsonData.Shootout?.Left && JsonData.Shootout.Left[line] === undefined ? "" : "d-none";
			document.getElementById(`ShootoutShot_${i}_Right_Hit`).className = (JsonData.Shootout?.Right && JsonData.Shootout.Right[line] == 1) ? "" : "d-none";
			document.getElementById(`ShootoutShot_${i}_Right_Past`).className = (JsonData.Shootout?.Right && JsonData.Shootout.Right[line] == 0) ? "" : "d-none";
			document.getElementById(`ShootoutShot_${i}_Right_Empty`).className = JsonData.Shootout?.Right && JsonData.Shootout.Right[line] === undefined ? "" : "d-none";
		}
		// 1. Обновляем счёт с накоплением (например, 4:4, 5:5, 6:6)
        document.getElementById('Shootout_Result_Left').textContent = JsonData.Shootout.Result.Left;
        document.getElementById('Shootout_Result_Right').textContent = JsonData.Shootout.Result.Right;
		
		
		const shootoutWinnerLeft = document.getElementById('ShootoutWinnerLeft');
		const shootoutWinnerRight = document.getElementById('ShootoutWinnerRight');
		if (shootoutWinnerLeft) shootoutWinnerLeft.classList.add('d-none');
		if (shootoutWinnerRight) shootoutWinnerRight.classList.add('d-none');

		if (JsonData.Shootout.Finished && JsonData.Shootout.Winner === 'Left' && shootoutWinnerLeft) {
			shootoutWinnerLeft.classList.remove('d-none');
		}
		else if (JsonData.Shootout.Finished && JsonData.Shootout.Winner === 'Right' && shootoutWinnerRight) {
			shootoutWinnerRight.classList.remove('d-none');
		}
		/*Object.entries(JsonData.Value).forEach(([key, value]) => {
			let LineNumber = Number(key)+1;
			if (key != 'Result') {
				let BoardIDHintLeft  = document.getElementById('ShootoutLayer' + LineNumber + '_Left_Hit');
				let BoardIDPastLeft  = document.getElementById('ShootoutLayer' + LineNumber + '_Left_Past');
				let BoardIDEmptyLeft = document.getElementById('ShootoutLayer' + LineNumber + '_Left_Empty');
				let BoardIDHintRight  = document.getElementById('ShootoutLayer' + LineNumber + '_Right_Hit');
				let BoardIDPastRight  = document.getElementById('ShootoutLayer' + LineNumber + '_Right_Past');
				let BoardIDEmptyRight = document.getElementById('ShootoutLayer' + LineNumber + '_Right_Empty');
				console.log('ShootoutLayer' + LineNumber + '_Left_Hit');
				if (key > 0 && key < 16 && value['Left'] == 2) {
					BoardIDHintLeft.classList.add("d-none");
					BoardIDPastLeft.classList.remove("d-none");
					BoardIDEmptyLeft.classList.add("d-none");
				}
				else if (key > 0 && key < 16 && value['Left'] == 1) {
					BoardIDHintLeft.classList.remove("d-none");
					BoardIDPastLeft.classList.add("d-none");
					BoardIDEmptyLeft.classList.add("d-none");
				}
				else if (key > 0 && key < 16 && value['Left'] == 0) {
					BoardIDHintLeft.classList.add("d-none");
					BoardIDPastLeft.classList.add("d-none");
					BoardIDEmptyLeft.classList.remove("d-none");
				}
				if (key > 0 && key < 16 && value['Right'] == 2) {
					BoardIDHintRight.classList.add("d-none");
					BoardIDPastRight.classList.remove("d-none");
					BoardIDEmptyRight.classList.add("d-none");
				}
				else if (key > 0 && key < 16 && value['Right'] == 1) {
					BoardIDHintRight.classList.remove("d-none");
					BoardIDPastRight.classList.add("d-none");
					BoardIDEmptyRight.classList.add("d-none");
				}
				else if (key > 0 && key < 16 && value['Right'] == 0) {
					BoardIDHintRight.classList.add("d-none");
					BoardIDPastRight.classList.add("d-none");
					BoardIDEmptyRight.classList.remove("d-none");
				}
			}
		});*/
	}
	function showBoardEndPeriod(JsonData,Action) {
		let NumberPeriod = JsonData.NumberPeriod ?? 1;
		let CountLeft = JsonData.EventDB.CountFixPeriod[NumberPeriod]?.Left ?? '';
		let CountRight = JsonData.EventDB.CountFixPeriod[NumberPeriod]?.Right ?? '';
		let PlayerLeft = JsonData.EventDB.PlayerLeft;
		let PlayerRight = JsonData.EventDB.PlayerRight;
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}

		if (CountLeft !== '' && CountRight !== '') {
			if (debuging != false) {console.log('Action: ' + Action);};
			const element = document.getElementById('root_board' + Action);
			if (element) {
				element.innerHTML = FS_BoardEndPeriod({
					'PlayerLeft-FullName':  PlayerLeft.FullName,
					'PlayerLeft-Place':     PlayerLeft.Place,
					'PlayerRight-FullName': PlayerRight.FullName,
					'PlayerRight-Place':    PlayerRight.Place,
					'CountLeft':  CountLeft == -1 ? '' : CountLeft,
					'CountRight': CountRight == -1 ? '' : CountRight,
					'NumberPeriod': NumberPeriod
				});
			}
			const PlayerLeftLogo = document.getElementById("PlayerLeftLogo");
			if (PlayerLeftLogo) {
				PlayerLeftLogo.style.backgroundImage = `url('LogoTeamLocal/${PlayerLeft.Logo}.png')`;
			}
			const PlayerRightLogo = document.getElementById("PlayerRightLogo");
			if (PlayerRightLogo) {
				PlayerRightLogo.style.backgroundImage = `url('LogoTeamLocal/${PlayerRight.Logo}.png')`;
			}
			showBoardAnimation(Action);
		}
		else {
			if (debuging != false) {console.log('Action: ' + Action + ' FIX ERROR');};
		}
	}
	function showBoardStartPeriod(JsonData,Action) {
		let NumberPeriod = JsonData.NumberPeriod ?? 1;
		let CountLeft = JsonData.EventDB.CountFixPeriod[NumberPeriod]?.Left ?? '';
		let CountRight = JsonData.EventDB.CountFixPeriod[NumberPeriod]?.Right ?? '';
		let PlayerLeft = JsonData.EventDB.PlayerLeft;
		let PlayerRight = JsonData.EventDB.PlayerRight;
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		

		if (CountLeft !== '' && CountRight !== '') {
			if (debuging != false) {console.log('Action: ' + Action);};
			const element = document.getElementById('root_board' + Action);
			if (element) {
				element.innerHTML = FS_BoardStartPeriod({
					'PlayerLeft-FullName':  PlayerLeft.FullName,
					'PlayerLeft-Place':     PlayerLeft.Place,
					'PlayerRight-FullName': PlayerRight.FullName,
					'PlayerRight-Place':    PlayerRight.Place,
					'CountLeft':  CountLeft == -1 ? '' : CountLeft,
					'CountRight': CountRight == -1 ? '' : CountRight,
					'NumberPeriod': NumberPeriod
				});
			}
			const PlayerLeftLogo = document.getElementById("PlayerLeftLogo");
			if (PlayerLeftLogo) {PlayerLeftLogo.style.backgroundImage = `url('LogoTeamLocal/${PlayerLeft.Logo}.png')`;}
			const PlayerRightLogo = document.getElementById("PlayerRightLogo");
			if (PlayerRightLogo) {PlayerRightLogo.style.backgroundImage = `url('LogoTeamLocal/${PlayerRight.Logo}.png')`;}
			showBoardAnimation(Action);
		}
		else {
			if (debuging != false) {console.log('Action: ' + Action + ' FIX ERROR');};
		}
	}	
	function showBoardFinalResultBottom(JsonData,Action) {
		let NumberPeriod = JsonData.NumberPeriod ?? 1;
		let CountLeft = JsonData.EventDB.CountFixPeriod[6]?.Left ?? '';
		let CountRight = JsonData.EventDB.CountFixPeriod[6]?.Right ?? '';
		let PlayerLeft = JsonData.EventDB.PlayerLeft;
		let PlayerRight = JsonData.EventDB.PlayerRight;
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		

		if (CountLeft !== '' && CountRight !== '') {
			if (debuging != false) {console.log('Action: ' + Action);};
			const element = document.getElementById('root_board' + Action);
			if (element) {
				element.innerHTML = FS_BoardFinalResultBottom({
					'PlayerLeft-FullName':  PlayerLeft.FullName,
					'PlayerLeft-Place':     PlayerLeft.Place,
					'PlayerRight-FullName': PlayerRight.FullName,
					'PlayerRight-Place':    PlayerRight.Place,
					'CountLeft':  CountLeft == -1 ? '' : CountLeft,
					'CountRight': CountRight == -1 ? '' : CountRight
				});
			}
			const PlayerLeftLogo = document.getElementById("TeamLeftLogo");
			if (PlayerLeftLogo) {PlayerLeftLogo.style.backgroundImage = `url('LogoTeamLocal/${PlayerLeft.Logo}.png')`;}
			const PlayerRightLogo = document.getElementById("TeamRightLogo");
			if (PlayerRightLogo) {PlayerRightLogo.style.backgroundImage = `url('LogoTeamLocal/${PlayerRight.Logo}.png')`;}
			showBoardAnimation(Action);
		}
		else {
			if (debuging != false) {console.log('Action: ' + Action + ' FIX ERROR');};
		}
	}
	function showBoardPause(JsonData,Action) {
		if (LocationIsStatic && JsonData.dAction != LocationStaticAction) {return;}
		if (boardOpen[Action]) {return;}
		if (debuging != false) {console.log('Action: ' + Action);};
		
		const element = document.getElementById('root_board' + Action);
		if (element) {
			element.innerHTML = FS_BoardPause({
				'PlayerLeftName':   JsonData.EventDB.PlayerLeft.FullName,
				'PlayerLeftPlace':  JsonData.EventDB.PlayerLeft.Place,
				'PlayerLeftIcon':   JsonData.EventDB.PlayerLeft.Logo,
				'PlayerRightName':  JsonData.EventDB.PlayerRight.FullName,
				'PlayerRightPlace': JsonData.EventDB.PlayerRight.Place,
				'PlayerRightIcon':  JsonData.EventDB.PlayerRight.Logo,
				'GameName':         JsonData.EventDB.GameName.FullName,
				'GameDate':         JsonData.EventDB.GameDate,
				'GameTime':         JsonData.EventDB.GameTime,
				'GamePlace':        JsonData.EventDB.GamePlace.FullName,
				'GameCity':         JsonData.EventDB.GamePlace.Place,
				'Timer':            "00:00",
			});
		}
		const PlayerLeftLogo = document.getElementById("TeamLeftLogo");
		const PlayerRightLogo = document.getElementById("TeamRightLogo");
		if (PlayerLeftLogo) {
			PlayerLeftLogo.style.backgroundImage = `url('LogoTeamLocal/${JsonData.EventDB.PlayerLeft.Logo}.png')`;
		}
		if (PlayerRightLogo) {
			PlayerRightLogo.style.backgroundImage = `url('LogoTeamLocal/${JsonData.EventDB.PlayerRight.Logo}.png')`;
		}

		Timer(JsonData.EventDB);

		showBoardAnimation(Action);
	}
	function showBoardAnimation(Action) {
		if (debuging != false) {console.log('Animation: Show board ' + Action + ' START');};
		//$('#board' + Action).removeClass("cl_boardOut");
		//$('#board' + Action).addClass("cl_boardIn");
		const BoardID = document.getElementById('board' + Action);
		BoardID.classList.remove("cl_boardOut");
		if (window.location.hash.slice(1) == "static_animation") {
			BoardID.classList.add("cl_boardStaticAnimation");
		}
		else {
			BoardID.classList.remove("cl_boardStaticAnimation");
		}
		BoardID.classList.add("cl_boardIn");

		BoardID.addEventListener('animationend', () => {
			if (debuging != false) {console.log('Animation: Show board ' + Action + ' END');};
			//BoardID.classList.remove("cl_boardStaticAnimation");
			boardOpen[Action] = true;
		}, {once: true});
		if (LocationIsStatic) {
			boardOpen[Action] = true;
		}
	}
	function hideBoard(Action) {
		if (boardOpen[Action]) {
			if (debuging != false) {console.log('Animation: Hide board ' + Action + ' START');};
			//$('#board' + Action ).removeClass("cl_boardIn");
			//$('#board' + Action ).addClass("cl_boardOut");
			const BoardID = document.getElementById('board' + Action);
			BoardID.classList.remove("cl_boardIn");
			if (window.location.hash.slice(1) == "static_animation") {
				BoardID.classList.add("cl_boardStaticAnimation");
			}
			else {
				BoardID.classList.remove("cl_boardStaticAnimation");
			}
			BoardID.classList.add("cl_boardOut");
			
			window.onanimationend = e => {
				if (e.animationName === Action + 'AnimLastOut') {
					if (debuging != false) {console.log('Animation: Hide board ' + Action + ' END');};
					BoardID.remove();
					boardOpen[Action] = false;
				}
			}
			if (Action == 'Welcome') {
				clearInterval(timerWelcome);
			}
		}
	}
	function currentTime() {
		let now = new Date();
		let msec = now.getMilliseconds(),
			sec = now.getSeconds(),
			min = now.getMinutes(),
			hour = now.getHours(),
			month = now.getMonth(),
			day = now.getDate(),
			year = now.getFullYear();
		day = day < 10 ? "0" + day : day;
		month = month < 10 ? "0" + (month+1) : (month+1);
		hour = hour < 10 ? "0" + hour : hour;
		min  = min < 10 ? "0" + min : min;
		sec  = sec < 10 ? "0" + sec : sec;
		msec  = msec < 100 ? "0" + msec : msec;
		msec  = msec < 10 ? "00" + msec : msec;

		// Displaying the time
		document.getElementById("CurrentTime").innerHTML = day + "." + month + "." + year +"   " + hour + ":" + min + ":" + sec +":" + msec.toString().substr(0, 1);
	}
	connect();
	
	if (LocationIsStatic) {
		if (LocationStaticAction == 'ShowBoardTimer') {
			
			showBoardTimer(null,'Timer');
		}
	}
});
