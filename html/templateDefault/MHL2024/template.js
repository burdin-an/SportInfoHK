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
 * @version   1.0.4
 */

//Шаблоны для титров

/* ################################################################################################
    Переменные:
        1) ${data['ArenaName']}   - Название арены
        2) ${data['Place']}       - Место проведения матча
        3) ${data['Date']}        - Дата
        4) ${data['LocalTime']}   - Местное время
        5) ${data['Weather']}     - Имя файла погоды
        6) ${data['Temperature']} - Температура
*/
const FS_BoardWelcome = (data) => `
<div id="boardWelcome" class="cl_boardWelcomeWrap">
    <div class="cl_boardWelcome">
        <div class="cl_WelcomeLayer2"></div>
        <div class="cl_WelcomeLayer2_1"></div>
        <div class="cl_WelcomeLayer2_2"></div>
        <div class="cl_WelcomeLayer3_Weather"><img src="/images/WeatherIcon/${data['Weather']}.svg" width="100px" height="100px"></div>
        <div class="cl_WelcomeLayer3_Date">${data['Date']}</div>
        <div class="cl_WelcomeLayer3_LocalTime" id="LocalTime">${data['LocalTime']}</div>
        <div class="cl_WelcomeLayer3_ArenaName">${data['ArenaName']}</div>
        <div class="cl_WelcomeLayer3_Place">${data['Place']}</div>
        <div class="cl_WelcomeLayer3_Temperature">${data['Temperature']}</div>
    </div>
</div>
`;

/* ################################################################################################
    Переменные:
        1) ${data['JudgeFirst-FullName']}  - Первый главный судья
        2) ${data['JudgeSecond-FullName']} - Второй главный судья
        3) ${data['JudgeThird-FullName']}  - Линейный судья
        4) ${data['JudgeFourth-FullName']} - Линейный судья
		5) ${data['JudgeFirst-Number']}  - Первый главный судья
        6) ${data['JudgeSecond-Number']} - Второй главный судья
        7) ${data['JudgeThird-Number']}  - Линейный судья
        8) ${data['JudgeFourth-Number']} - Линейный судья
*/
const FS_BoardJudges = (data) => `
<div id="boardJudges" class="cl_boardJudges">
	<div class="JudgesLeft">
		<div class="JudgesClassBoss">
			<div class="JudgesBossLayer2"></div>
			<div class="JudgesBossLayer2_1"></div>
			<div class="JudgesBossLayer2_2"></div>
			<div class="JudgesBoss_Layer3_First"><span class="JudgesNumber">${data['JudgeFirst-Number']}</span>${data['JudgeFirst-FullName']}</div>
			<div class="JudgesBoss_Layer3_Second"><span class="JudgesNumber">${data['JudgeSecond-Number']}</span>${data['JudgeSecond-FullName']}</div>
			<div class="JudgesBoss_Layer3_Title"><span>REFEREES</span></div>
		</div>
	</div>
	<div class="JudgesRight">
		<div class="JudgesClassLines">
			<div class="JudgesBossLayer2"></div>
			<div class="JudgesBossLayer2_1"></div>
			<div class="JudgesBossLayer2_2"></div>
			<div class="JudgesBoss_Layer3_First"><span class="JudgesNumber">${data['JudgeThird-Number']}</span>${data['JudgeThird-FullName']}</div>
			<div class="JudgesBoss_Layer3_Second"><span class="JudgesNumber">${data['JudgeFourth-Number']}</span>${data['JudgeFourth-FullName']}</div>
			<div class="JudgesBoss_Layer3_Title"><span>LINESMEN</span></div>
		</div>
	</div>
</div>
`;

/* ################################################################################################
    Переменные:
        1) ${data['CommentatorFirst']}  - Первый комментатор
        2) ${data['CommentatorSecond']} - Второй комментатор
*/
const FS_BoardCommentators = (data) => `
<div id="boardCommentators" class="cl_CommentatorsWrap">
	<div class="cl_Commentators">
        <div class="cl_Commentators_Layer2"></div>
        <div class="cl_Commentators_Layer2_1"></div>
        <div class="cl_Commentators_Layer2_2"></div>
		<div class="cl_Commentators_Layer3_First"><span>${data['CommentatorFirst']}</span></div>
		<div class="cl_Commentators_Layer3_Second"><span>${data['CommentatorSecond']}</span></div>
        <div class="cl_Commentators_Layer3_Title"><span id="Commentators_One" class="">COMMENTATOR</span><span id="Commentators_Two" class="d-none">COMMENTATORS</span></div>
	</div>
</div>
`;

/* ################################################################################################
    Переменные:
        1) ${data['Title']}  - 
        2) ${data['FullName']} - 
*/
const FS_BoardTeamTrainer = (data) => `
<div id="boardTeamTrainer" class="cl_boardTeamTrainerWrap">
    <div class="cl_boardTeamTrainer">
        <div class="cl_TeamTrainerLayer2_0">
            <div class="cl_TeamTrainerLayer2_0_1">
                <div class="cl_TeamTrainerLayer2_0_1_1">HEAD COACH</div>
                <div class="cl_TeamTrainerLayer2_0_1_2"></div>
            </div>
        </div>
        <div class="cl_TeamTrainerLayer2_1"></div>
        <div class="cl_TeamTrainerLayer2_2"></div>
        <div class="cl_TeamTrainerLayer3_1">
            <div class="cl_TeamTrainerLayer3_1_FullName">${data['FullName']}</div>
        </div>
        <div class="cl_TeamTrainerLayer3_Place"></div>
        <div class="cl_TeamTrainerLayer3_Logo"><div id="TeamLogo"></div></div>
    </div>
</div>
`;

/* ################################################################################################
    Переменные:
        1) ${data['Number']}  - Номер игрока
        2) ${data['FullName']} - ФИО
		3) ${data['FullName']} - Фамилия инициалы
		4) ${data['Role']} - Роль
		5) ${data['Position']} - Позиция
*/
const FS_BoardPlayerEjection = (data) => `
<div id="boardPlayerEjection" class="cl_boardPlayerEjectionWrap">
    <div class="cl_boardPlayerEjection">
        <div class="cl_PlayerEjectionLayer2_0">
            <div class="cl_PlayerEjectionLayer2_0_1">
                <div class="cl_PlayerEjectionLayer2_0_1_1">PENALTY ${data.PenaltyTime || ''}</div>
                <div class="cl_PlayerEjectionLayer2_0_1_2"></div>
            </div>
        </div>
        <div class="cl_PlayerEjectionLayer2_1"></div>
        <div class="cl_PlayerEjectionLayer2_2"></div>
        <div class="cl_PlayerEjectionLayer3_1">
            <div class="cl_PlayerEjectionLayer3_1_FullName"><span class="cl_boardPlayerEjection_Number">${data['Number']}</span>${data['FullName']}</div>
        </div>
        <div class="cl_PlayerEjectionLayer3_Place"></div>
        <div class="cl_PlayerEjectionLayer3_Logo"><div id="TeamLogo"></div></div>
        ${data.PenaltyTime && data.Photo ? '<div id="PlayerTeamPhoto"></div>' : ''}
    </div>
</div>
`;
/* ################################################################################################
    Переменные:
        1) ${data['Number']}  - Номер игрока
        2) ${data['FullName']} - ФИО
		3) ${data['FullName']} - Фамилия инициалы
		4) ${data['Role']} - Роль
		5) ${data['Position']} - Позиция
*/
const FS_BoardPlayerGoal = (data) => `
<div id="boardPlayerGoal" class="cl_boardPlayerGoalWrap">
    <div class="cl_boardPlayerGoal">
        <div class="cl_PlayerGoalLayer2_0">
            <div class="cl_PlayerGoalLayer2_0_1">
                <div class="cl_PlayerGoalLayer2_0_1_1">${data['RoleEN']}</div>
                <div class="cl_PlayerGoalLayer2_0_1_2"></div>
            </div>
        </div>
        <div class="cl_PlayerGoalLayer2_1"></div>
        <div class="cl_PlayerGoalLayer2_2"></div>
        <div class="cl_PlayerGoalLayer3_1">
            <div class="cl_PlayerGoalLayer3_1_FullName"><span class="cl_boardPlayerGoal_Number">${data['Number']}</span>${data['FullName']}</div>
        </div>
        <div class="cl_PlayerGoalLayer3_Place"></div>
        <div class="cl_PlayerGoalLayer3_Logo"><div id="TeamLogo"></div></div>
    </div>
</div>
`;

/* ################################################################################################
    Переменные:
        1) ${data['Number']}  - Номер игрока
        2) ${data['FullName']} - ФИО
		3) ${data['FullName']} - Фамилия инициалы
		4) ${data['Role']} - Роль
		5) ${data['Position']} - Позиция
*/
const FS_BoardPlayerTeam = (data) => `
<div id="boardPlayerTeam" class="cl_boardPlayerTeamWrap">
    <div class="cl_boardPlayerTeam">
        <div class="cl_PlayerTeamLayer2_0">
            <div class="cl_PlayerTeamLayer2_0_1">
                <div class="cl_PlayerTeamLayer2_0_1_1">${data['RoleEN']}</div>
                <div class="cl_PlayerTeamLayer2_0_1_2"></div>
            </div>
        </div>
        <div class="cl_PlayerTeamLayer2_1"></div>
        <div class="cl_PlayerTeamLayer2_2"></div>
        <div class="cl_PlayerTeamLayer3_1">
            <div class="cl_PlayerTeamLayer3_1_FullName"><span class="cl_boardPlayerTeam_Number">${data['Number']}</span>${data['FullName']}</div>
        </div>
        <div class="cl_PlayerTeamLayer3_Place"></div>
        <div class="cl_PlayerTeamLayer3_Logo"><div id="TeamLogo"></div></div>
    </div>
</div>
`;


/* ################################################################################################
    Переменные:
        1) ${data['NamePlayer1']}  - Название первой команды
        2) ${data['NamePlayer2']}  - Название второй команды
        3) ${data['CountPlayer1']} - Счёт первой команды
        4) ${data['CountPlayer2']} - Счёт первой команды
        5) ${data['Period']}       - Период
        6) ${data['Timer']}        - Оставшееся время до окончания периода
        7) ${data['DeletePlayerLeft1Count']} - 
        8) ${data['DeletePlayerLeft1Time']}  - 
*/
const FS_BoardCount = (data) => `
<div id="boardCount" class="cl_boardCount">
	<div id="DeletePlayerOneLineBlock" class="cl_boardCountPowerPlay">
		<div class="CountClassCountPowerPlayScores">
			<div class="CountClassCountPowerPlayScores_Time"><span id="DeletePlayerOneLineTime">00:00</span></div><div class="CountClassCountPowerPlayScores_Text"><span id="CountClassCountPowerPlayScores_Text_PowerPlay" class="d-none">POWER PLAY</span><span id="CountClassCountPowerPlayScores_Text_Both" class="d-none"><span id="CountClassCountPowerPlayScores_Text_Left"></span> ON <span id="CountClassCountPowerPlayScores_Text_Right"></span></span></div>
		</div>
	</div>
	<div class="cl_boardCountWrap">
		<div class="CountScores">
			<div class="CountScores_Layer1">
				<div class="CountScores_Layer1_Left">&nbsp;</div>
				<div class="CountScores_Layer1_Right">&nbsp;</div>
				<div class="CountScores_Layer1_Bottom">&nbsp;</div>
			</div>
			<div class="CountClassLayer1">
				<div class="CountClassLinePlayerLeft">
					<div id="CountClassPlayerLeftLogo">&nbsp;</div><div id="CountClassPlayerLeftShortName">${data['PlayerLeftShortName']}</div><div id="CountClassPlayerLeftCount">${data['CountPlayerLeft']}</div>
				</div>
				<div class="CountClassLinePlayerRight">
					<div id="CountClassPlayerRightLogo">&nbsp;</div><div id="CountClassPlayerRightShortName">${data['PlayerRightShortName']}</div><div id="CountClassPlayerRightCount">${data['CountPlayerRight']}</div><div>&nbsp;</div>
				</div>
				<div class="CountClassLineCount">
					<div id="CountClassTime">${data['Timer']}</div>
					<div id="CountClassTimeHR">
						<div id="CountClassPause" class="d-none">BREAK</div>
						<div id="CountClassWarmUp" class="d-none">WARMUP</div>
					</div>
					<div id="CountClassPeriodBlock">
						<span id="PeriodOne" class="d-none">|</span>
						<span id="PeriodTwo" class="d-none">||</span>
						<span id="PeriodThree" class="d-none">|||</span>
						<span id="PeriodOT" class="d-none">OT</span>
						<span id="PeriodSO" class="d-none">SO</span>
						<span class="CountClassPeriodPost"></span>
					</div>
				</div>
			</div>
			<div class="CountScores_Layer2">
				<div class="CountScores_Layer2_Left">&nbsp;</div>
				<div class="CountScores_Layer2_Right">&nbsp;</div>
				<div class="CountScores_Layer2_Bottom">&nbsp;</div>
			</div>
			<div class="CountClassLayer_Goal">
				<div class="CountClassLayer_Goal_Text d-none">GOOOOL!</div>
				<div class="CountClassLayer_TimeOut_Text d-none">TIMEOUT</div>
				<div id="CountClassLayer_Goal_LeftLogo">&nbsp;</div>
				<div id="CountClassLayer_Goal_RightLogo">&nbsp;</div>
			</div>
		</div>
	</div>
</div>`;
// Верхний титр живёт отдельно от табло, чтобы обновления времени и штрафов не прерывали показ.
const FS_BoardGoalTop = ({Value: player, TeamPosition: side, EventDB: match}) => {
	const goal = player.Goal;
	const roster = Object.values(match['Player' + side].Players || {});
	const board = document.querySelector('#boardCount:not(.cl_boardOut)');
	const row = board?.querySelector('.CountClassLinePlayer' + side);
	const panel = document.createElement('div');
	panel.className = 'goalTop' + (board ? '' : ' goalTop--alone');
	panel.innerHTML = `
		<div class="goalTop__wipe"></div>
		<div class="goalTop__wipe"></div>
		<div class="goalTop__wipe"></div>
		<div class="goalTop__wipe"></div>
		<div class="goalTop__band"></div>
		<div class="goalTop__logo"></div>
		<div class="goalTop__number"></div>
		<div class="goalTop__photo"></div>
		<div class="goalTop__name"></div>
		<div class="goalTop__details">
			<div class="goalTop__time"></div>
			<div class="goalTop__assists"></div>
		</div>`;
	const part = name => panel.querySelector('.goalTop__' + name);
	const setImage = (target, folder, file) => {
		const img = new Image();
		img.alt = '';
		img.onerror = () => img.remove();
		img.src = folder + '/' + file + '.png';
		target.append(img);
	};
	if (player.TeamLogo) setImage(part('logo'), 'LogoTeamLocal', player.TeamLogo);
	if (player.Photo && player.Photo !== 'PHOTO_DEFAULT') {
		setImage(part('photo'), 'PhotoPlayersLocal', player.Photo);
	}
	part('number').textContent = player.Key;
	part('name').textContent = player.FullName || player.ShortName;
	const time = goal.GameMin >= 0 && goal.GameSec >= 0
		? [goal.GameMin, goal.GameSec].map(n => String(n).padStart(2, '0')).join(':') : '';
	part('time').textContent = [time, goal.Strength].filter(Boolean).join('\n');
	for (const num of (goal.Assists || []).slice(0, 2)) {
		const assist = roster.find(p => Number(p.Key) === Number(num));
		const line = document.createElement('div');
		line.textContent = assist ? (assist.ShortName || assist.FullName) + ' (' + num + ')' : '№ ' + num;
		part('assists').append(line);
	}
	document.getElementById('root_board').append(panel);
	const fitNames = () => {
		if (!panel.isConnected) return;
		for (const line of [part('name'), ...part('assists').children]) {
			line.style.transform = line.scrollWidth > line.clientWidth
				? 'scaleX(' + line.clientWidth / line.scrollWidth + ')' : '';
		}
	};
	fitNames();
	document.fonts.ready.then(fitNames);

	// Общая длительность позволяет развернуть все слои даже посреди появления.
	const duration = 1450;
	const animations = [];
	function animate(node, frames, delay, length) {
		animations.push(node.animate(frames, {
			delay, duration: length, endDelay: duration - delay - length,
			fill: 'both', easing: 'ease-in-out'
		}));
	}
	const slide = {transform: ['translateX(-101%)', 'translateX(0)']};
	panel.querySelectorAll('.goalTop__wipe').forEach((layer, i) => animate(layer, slide, i * 165, 340));
	animate(part('band'), {transform: ['translateX(101%)', 'translateX(0)']}, 740, 390);
	animate(part('logo'), slide, 980, 340);
	animate(part('photo'), {transform: ['translateY(105%)', 'translateY(0)']}, 1090, 360);
	for (const name of ['name', 'number', 'details']) animate(part(name), {opacity: [0, 1]}, 1140, 310);
	if (row) {
		board.classList.add('goalTopActive');
		row.classList.add('goalTopTeam');
		animate(row, {backgroundPosition: ['100% 0', '0% 0']}, 180, 480);
		animate(row, {color: ['#fff', '#b51817']}, 350, 200);
		for (const child of row.children) animate(child, {opacity: [1, 0, 0, 1]}, 150, 820);
	}
	let closing = false;
	const timer = setTimeout(hide, 7900);
	function remove() {
		clearTimeout(timer);
		if (!panel.isConnected) return;
		for (const animation of animations) animation.cancel();
		panel.remove();
		board?.classList.remove('goalTopActive');
		row?.classList.remove('goalTopTeam');
	}
	function hide() {
		if (closing || !panel.isConnected) return;
		closing = true;
		clearTimeout(timer);
		if (!animations[0].currentTime) return remove();
		animations[0].onfinish = remove;
		for (const animation of animations) {
			animation.playbackRate = -1.3;
			animation.play();
		}
	}
	return {hide, remove};
};

const FS_BoardGoal2 = () => `
<div id="boardGoal2" class="cl_boardGoal2">
	<div class="cl_boardGoal2Wrap">
		<div class="Goal2ClassScores">
			<div class="Goal2ClassLayer">
				<div class="Goal2ClassLayer_Text">GOOOOL!</div>
				<div id="Goal2ClassLayer_Logo">&nbsp;</div>
			</div>
		</div>
	</div>
</div>`;
/* ################################################################################################
    Переменных нет
*/
const FS_BoardLogo1 = (data) => `<div id="boardLogo1" class="cl_boardLogo1"></div>`;

/* ################################################################################################
    Переменные:
        1) ${data['NamePlayer1']}  - Название первой команды
        2) ${data['NamePlayer2']}  - Название второй команды
        3) ${data['CountPlayer1']} - Счёт первой команды
        4) ${data['CountPlayer2']} - Счёт первой команды
        5) ${data['Period']}       - Период
        6) ${data['Timer']}        - Оставшееся время до окончания периода
        7) ${data['DeletePlayerLeft1Count']} - 
        8) ${data['DeletePlayerLeft1Time']}  - 
*/
const FS_BoardStart = (data) => `
<div id="boardStart" class="cl_StartWrap">
    <div class="cl_Start">
        <div class="cl_Start_Layer1">
            <div class="cl_Start_Layer2_1"></div>
            <div class="cl_Start_Layer2_2"></div>
            <div class="cl_Start_Layer2_3"></div>
            <div class="cl_Start_Layer3"></div>
            <div class="cl_Start_Layer6">
                <div id="TeamLeftLogo" class="cl_Start_Layer6_1"></div>
                <div id="TeamRightLogo" class="cl_Start_Layer6_2"></div>
            </div>
            <div class="cl_Start_Layer10">VS</div>
            <div class="cl_Start_Layer7">
                <div class="cl_Start_Layer7_Left">
                    <div id="StartClassPlayerLeftName">${data['PlayerLeftName']}</div>
                </div>
                <div class="cl_Start_Layer7_Right">
                    <div id="StartClassPlayerRightName">${data['PlayerRightName']}</div>
                </div>
            </div>
            
            <div class="cl_Start_Layer8">${data['GameName']}</div>
            <div class="cl_Start_Layer9">${data['GamePlace']}, ${data['GameCity']}</div>
			<div id="LigaLogo" class="cl_Start_Layer11"></div>
        </div>
        <div class="cl_Start_Layer4_1"></div>
        <div class="cl_Start_Layer4_2"></div>
    </div>
</div>`;

/* ################################################################################################
    Переменные:
        1) ${data['PlayerFullName']}  - Название первой команды
        2) ${data['PlayerPlace']}  - Название второй команды
        3) ${data['PlayerPlace']} - Счёт первой команды
        4) ${data['PlayerMiddleLet']} - Счёт первой команды
        5) ${data['PlayerBoss']}       - Период
        6) ${data['PlayerTrainer']}        - Оставшееся время до окончания периода
        7) ${data['PlayerAdministrator']} - 
        8) ${data['PlayerVratari']}  - 
*/
const FS_BoardTeamRoster = (data) => `
<div id="boardTeamRoster" class="cl_TeamRosterWrap">
    <div class="cl_TeamRoster">
        <div class="cl_TeamRoster_Layer1">
            <div class="cl_TeamRoster_Layer2_1"></div>
            <div class="cl_TeamRoster_Layer2_2"></div>
            <div class="cl_TeamRoster_Layer2_3"></div>
            <div class="cl_TeamRoster_Layer3"></div>
            <div class="cl_TeamRoster_Layer6">
                <div id="TeamLeftLogo" class="cl_TeamRoster_Layer6_1"></div>
            </div>
            <div class="cl_TeamRoster_Layer7">
                <div class="cl_TeamRoster_Layer7_Left">
                    <div id="TeamRosterClassPlayerLeftName">${data['TeamFullName']}</div>
                </div>
            </div>
            <div id="LigaLogo" class="cl_TeamRoster_Layer11"></div>
            <div class="cl_TeamRoster_Layer8">${data['TeamTrainer']}</div>
			<div class="cl_TeamRoster_Layer10">HEAD COACH</div>
            <div class="cl_TeamRoster_Layer9">TEAM ROSTER</div>
			<div id="TeamRosterClassVratari"><div class="title">GOALTENDERS</div>${data['TeamVratari']}</div>
    		<div id="TeamRosterClassSecurity"><div class="title">DEFENSEMEN</div>${data['TeamSecurity']}</div>
    		<div id="TeamRosterClassNapadenie"><div class="title">FORWARDS</div>${data['TeamNapadenie']}</div>
        </div>
        <div class="cl_TeamRoster_Layer4_1"></div>
        <div class="cl_TeamRoster_Layer4_2"></div>
    </div>
</div>
`;

/* ################################################################################################
    Переменные:
        1) ${data['PlayerFullName']}  - Название первой команды
*/
const FS_BoardStart5Player = (data) => `
<div id="boardStart5Player" class="cl_boardStart5Player">
	<div class="Start5Player_Left">
		<div class="Start5Player_Boss">
			<div class="Start5Player_Boss_Layer2_1"></div>
			<div class="Start5Player_Boss_Layer2_2"></div>
            <div class="Start5Player_Boss_Logo">
                <div id="TeamLeftLogo"></div>
            </div>
            <div class="Start5Player_Boss_Layer3">
                <div class="Start5Player_Boss_Layer3_1"><span class="Start5Player_Number">Н${data['TeamPlayer-LF-Number']}</span>${data['TeamPlayer-LF-FullName']}</div>
                <div class="Start5Player_Boss_Layer3_2"><span class="Start5Player_Number">Н${data['TeamPlayer-CF-Number']}</span>${data['TeamPlayer-CF-FullName']}</div>
                <div class="Start5Player_Boss_Layer3_3"><span class="Start5Player_Number">Н${data['TeamPlayer-RF-Number']}</span>${data['TeamPlayer-RF-FullName']}</div>
                <div class="Start5Player_Boss_Layer3_4"><span class="Start5Player_Number">З${data['TeamPlayer-LD-Number']}</span>${data['TeamPlayer-LD-FullName']}</div>
                <div class="Start5Player_Boss_Layer3_5"><span class="Start5Player_Number">З${data['TeamPlayer-RD-Number']}</span>${data['TeamPlayer-RD-FullName']}</div>
            </div>
		</div>
	</div>
</div>`;

/* ################################################################################################
    Переменные:
        1) ${data['']} - Название первой команды
        2) ${data['']} - Название второй команды
        3) ${data['']} - Счёт первой команды
        4) ${data['']} - Счёт первой команды
        5) ${data['']} - Период
        6) ${data['']} - Оставшееся время до окончания периода
        7) ${data['']} - 
        8) ${data['']} - 
*/
const FS_BoardEndPeriod = (data) => `
<div id="boardEndPeriod" class="cl_EndPeriodWrap">
	<div class="cl_EndPeriod_Layer2_1"></div>
	<div class="cl_EndPeriod_Layer2_2"></div>
	<div class="cl_EndPeriod_Layer2_3">
		<div class="cl_EndPeriod_Layer2_3_1">
			<div class="cl_boardEndPeriod__PlayerLeftLogo" id="PlayerLeftLogo"></div>
			<div class="cl_boardEndPeriod__PlayerLeftName">${data['PlayerLeft-FullName']}</div>
			<div class="cl_boardEndPeriod__PlayerLeftPlace">${data['PlayerLeft-Place']}</div>
			<div class="cl_boardEndPeriod__PlayerRightLogo" id="PlayerRightLogo"></div>
			<div class="cl_boardEndPeriod__PlayerRightName">${data['PlayerRight-FullName']}</div>
			<div class="cl_boardEndPeriod__PlayerRightPlace">${data['PlayerRight-Place']}</div>
		</div>
		<div class="cl_EndPeriod_Layer2_3_2">
			<div class="cl_boardEndPeriod__PeriodNumber">
				<div class="cl_boardEndPeriod__PeriodNumber__Top">
					<div class="cl_boardEndPeriod__PlayerLeftCount">${data['CountLeft']}</div>
					<div class="cl_boardEndPeriod__PlayerCountRazdel"></div>
					<div class="cl_boardEndPeriod__PlayerRightCount">${data['CountRight']}</div>
				</div>
				<div class="cl_boardEndPeriod__PeriodNumber__Bottom">AFTER ${data['NumberPeriod']} PERIOD</div>
			</div>
		</div>
	</div>
</div>`;
/* ################################################################################################
    Переменные:
        1) ${data['']} - Название первой команды
        2) ${data['']} - Название второй команды
        3) ${data['']} - Счёт первой команды
        4) ${data['']} - Счёт первой команды
        5) ${data['']} - Период
        6) ${data['']} - Оставшееся время до окончания периода
        7) ${data['']} - 
        8) ${data['']} - 
*/
const FS_BoardStartPeriod = (data) => `
<div id="boardStartPeriod" class="cl_StartPeriodWrap">
	<div class="cl_StartPeriod_Layer2_1"></div>
	<div class="cl_StartPeriod_Layer2_2"></div>
	<div class="cl_StartPeriod_Layer2_3">
		<div class="cl_StartPeriod_Layer2_3_1">
			<div class="cl_boardStartPeriod__PlayerLeftLogo" id="PlayerLeftLogo"></div>
			<div class="cl_boardStartPeriod__PlayerLeftName">${data['PlayerLeft-FullName']}</div>
			<div class="cl_boardStartPeriod__PlayerLeftPlace">${data['PlayerLeft-Place']}</div>
			<div class="cl_boardStartPeriod__PlayerRightLogo" id="PlayerRightLogo"></div>
			<div class="cl_boardStartPeriod__PlayerRightName">${data['PlayerRight-FullName']}</div>
			<div class="cl_boardStartPeriod__PlayerRightPlace">${data['PlayerRight-Place']}</div>
		</div>
		<div class="cl_StartPeriod_Layer2_3_2">
			<div class="cl_boardStartPeriod__PeriodNumber">
				<div class="cl_boardStartPeriod__PeriodNumber__Top">
					<div class="cl_boardStartPeriod__PlayerLeftCount">${data['CountLeft']}</div>
					<div class="cl_boardStartPeriod__PlayerCountRazdel"></div>
					<div class="cl_boardStartPeriod__PlayerRightCount">${data['CountRight']}</div>
				</div>
				<div class="cl_boardStartPeriod__PeriodNumber__Bottom">${data['NumberPeriod']} PERIOD</div>
			</div>
		</div>
	</div>
</div>`;
/* ################################################################################################
    Переменные:
        1) ${data['JudgeFirst-FullName']}  - Первый главный судья
        2) ${data['JudgeSecond-FullName']} - Второй главный судья
        3) ${data['JudgeThird-FullName']}  - Линейный судья
        4) ${data['JudgeFourth-FullName']} - Линейный судья
		5) ${data['JudgeFirst-Number']}  - Первый главный судья
        6) ${data['JudgeSecond-Number']} - Второй главный судья
        7) ${data['JudgeThird-Number']}  - Линейный судья
        8) ${data['JudgeFourth-Number']} - Линейный судья
*/
const FS_BoardTeamRoom = (data) => `
<div id="boardTeamRoom" class="cl_boardTeamRoom">
	<div class="TeamRoomLeft">
		<div class="TeamRoomClassBoss">
			<div class="TeamRoomBossLayer2"></div>
			<div class="TeamRoomBossLayer2_1"></div>
			<div class="TeamRoomBossLayer2_2"></div>
			<div class="TeamRoomBoss_Layer3_First">
                <div class="TeamRoomBoss_Layer3_First_1">${data['TeamName']}</div>
            </div>
			<div class="TeamRoomBoss_Layer3_Second">
                <div id="TeamRoomLogo" class="TeamRoomBoss_Layer3_Second_1"></div>
            </div>
			<div class="TeamRoomBoss_Layer3_Title"><span>TEAM ROOM</span></div>
		</div>
	</div>
</div>
`;
/* ################################################################################################
    Переменные:
        1) 
        2) 
        3) 
        4) 
		5) 
        6) 
        7) 
        8) 
*/
const FS_BoardStart5LeftAndRight = (data) => `
<div id="boardStart5LeftAndRight" class="cl_boardStart5LeftAndRight">
	<div class="Start5LeftAndRight_Left">
		<div class="Start5LeftAndRight_Boss">

			<div class="Start5LeftAndRight_Boss_Layer2_1"></div>
			<div class="Start5LeftAndRight_Boss_Layer2_2"></div>
            <div class="Start5LeftAndRight_Boss_Logo">
                <div id="TeamLeftLogo"></div>
            </div>
            <div class="Start5LeftAndRight_Boss_Layer3">
                <div class="Start5LeftAndRight_Boss_Layer3_1"><span class="Start5LeftAndRight_Number">F${data['TeamLeft-LF-Number']}</span>${data['TeamLeft-LF-FullName']}</div>
                <div class="Start5LeftAndRight_Boss_Layer3_2"><span class="Start5LeftAndRight_Number">F${data['TeamLeft-CF-Number']}</span>${data['TeamLeft-CF-FullName']}</div>
                <div class="Start5LeftAndRight_Boss_Layer3_3"><span class="Start5LeftAndRight_Number">F${data['TeamLeft-RF-Number']}</span>${data['TeamLeft-RF-FullName']}</div>
                <div class="Start5LeftAndRight_Boss_Layer3_4"><span class="Start5LeftAndRight_Number">D${data['TeamLeft-LD-Number']}</span>${data['TeamLeft-LD-FullName']}</div>
                <div class="Start5LeftAndRight_Boss_Layer3_5"><span class="Start5LeftAndRight_Number">D${data['TeamLeft-RD-Number']}</span>${data['TeamLeft-RD-FullName']}</div>
            </div>
		</div>
	</div>
	<div class="Start5LeftAndRight_Right">
		<div class="Start5LeftAndRight_Lines">
			<div class="Start5LeftAndRight_Boss_Layer2_1"></div>
			<div class="Start5LeftAndRight_Boss_Layer2_2"></div>
            <div class="Start5LeftAndRight_Boss_Logo">
                <div id="TeamRightLogo"></div>
            </div>
            <div class="Start5LeftAndRight_Boss_Layer3">
                <div class="Start5LeftAndRight_Boss_Layer3_1"><span class="Start5LeftAndRight_Number">F${data['TeamRight-LF-Number']}</span>${data['TeamRight-LF-FullName']}</div>
                <div class="Start5LeftAndRight_Boss_Layer3_2"><span class="Start5LeftAndRight_Number">F${data['TeamRight-CF-Number']}</span>${data['TeamRight-CF-FullName']}</div>
                <div class="Start5LeftAndRight_Boss_Layer3_3"><span class="Start5LeftAndRight_Number">F${data['TeamRight-RF-Number']}</span>${data['TeamRight-RF-FullName']}</div>
                <div class="Start5LeftAndRight_Boss_Layer3_4"><span class="Start5LeftAndRight_Number">D${data['TeamRight-LD-Number']}</span>${data['TeamRight-LD-FullName']}</div>
                <div class="Start5LeftAndRight_Boss_Layer3_5"><span class="Start5LeftAndRight_Number">D${data['TeamRight-RD-Number']}</span>${data['TeamRight-RD-FullName']}</div>
            </div>
		</div>
	</div>
</div>
`;


/* ################################################################################################
    Переменные:
        1) ${data['NamePlayer1']}  - Название первой команды
        2) ${data['NamePlayer2']}  - Название второй команды
        3) ${data['CountPlayer1']} - Счёт первой команды
        4) ${data['CountPlayer2']} - Счёт первой команды
        5) ${data['Period']}       - Период
        6) ${data['Timer']}        - Оставшееся время до окончания периода
        7) ${data['DeletePlayerLeft1Count']} - 
        8) ${data['DeletePlayerLeft1Time']}  - 
*/
const FS_BoardShootout_1_1 = (data) => `
<div id="boardShootout_1_1" class="cl_boardShootout_1_1">
    <div id="DeletePlayerOneLineBlock" class="cl_boardShootoutPowerPlay">
        <div class="ShootoutShootoutPowerPlayScores">
            <div class="ShootoutShootoutPowerPlayScores_Text"><span id="ShootoutShootoutPowerPlayScores_Text_PowerPlay">SHOOTOUT</span></div>
        </div>
    </div>
	<div class="ShootoutScores">
		<div class="ShootoutLayer1">
			<div class="ShootoutLinePlayerLeft">
				<div id="ShootoutTeamLeftLogo">&nbsp;</div><div id="ShootoutTeamLeftShortName">${data['TeamLeftShortName']}</div>
			</div>
			<div class="ShootoutLinePlayerRight">
				<div id="ShootoutTeamRightLogo">&nbsp;</div><div id="ShootoutTeamRightShortName">${data['TeamRightShortName']}</div>
			</div>
		</div>
	</div>
	<div class="ShootoutLayer2">
		<div class="ShootoutLayer2_1">
			<div class="ShootoutLayer2_1_1">
				<div class="ShootoutLayer2_Left">
					<span id="ShootoutLayer2_Left_Hit" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
					</span>
					<span id="ShootoutLayer2_Left_Past" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
					</span>
					<span id="ShootoutLayer2_Left_Empty" class="">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
					</span>
				</div>
				<div class="ShootoutLayer2_Center">
					<hr>
				</div>
				<div class="ShootoutLayer2_Right">
					<span id="ShootoutLayer2_Right_Hit" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
					</span>
					<span id="ShootoutLayer2_Right_Past" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
					</span>
					<span id="ShootoutLayer2_Right_Empty" class="">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
					</span>
				</div>
			</div>
		</div>
	</div>
	<div class="ShootoutLayer7">
		<div class="ShootoutLayer7_0">
			<div class="ShootoutLayer7_0_1">
				TOTAL
			</div>
		</div>
		<div class="ShootoutLayer7_1">
			<div class="ShootoutLayer7_1_1">
				<div id="Shootout_Result_Left" class="ShootoutLayer7_Left">
					0
				</div>
				<div class="ShootoutLayer7_Center">
					<hr>
				</div>
				<div id="Shootout_Result_Right" class="ShootoutLayer7_Right">
					0
				</div>
			</div>
		</div>
	</div>
</div>`;
/* ################################################################################################
    Переменные:
        1) ${data['NamePlayer1']}  - Название первой команды
        2) ${data['NamePlayer2']}  - Название второй команды
        3) ${data['CountPlayer1']} - Счёт первой команды
        4) ${data['CountPlayer2']} - Счёт первой команды
        5) ${data['Period']}       - Период
        6) ${data['Timer']}        - Оставшееся время до окончания периода
        7) ${data['DeletePlayerLeft1Count']} - 
        8) ${data['DeletePlayerLeft1Time']}  - 
*/
const FS_BoardShootout_1_3 = (data) => `
<div id="boardShootout_1_3" class="cl_boardShootout_1_3">
	<div class="ShootoutTeam">
        <div class="ShootoutTeamHeader">
            <div class="ShootoutTeamHeaderBox">
                <div class="ShootoutTeamHeaderText"><span>SHOOTOUT</span></div>
            </div>
        </div>
		<div class="ShootoutTeamBody">
			<div class="ShootoutLinePlayerLeft">
				<div id="ShootoutTeamLeftLogo">&nbsp;</div><div id="ShootoutTeamLeftShortName">${data['TeamLeftShortName']}</div>
			</div>
			<div class="ShootoutLinePlayerRight">
				<div id="ShootoutTeamRightLogo">&nbsp;</div><div id="ShootoutTeamRightShortName">${data['TeamRightShortName']}</div>
			</div>
		</div>
	</div>
	${data['Shot']}
	<div class="ShootoutResult">
		<div class="ShootoutResultHeader">
			<div class="ShootoutResultHeaderText">
				TOTAL
			</div>
		</div>
		<div class="ShootoutResultBody">
			<div class="ShootoutResultBodyBox">
				<div class="ShootoutResult_Left">
					<span id="Shootout_Result_Left">0</span>
					<span id="ShootoutWinnerLeft" class="ShootoutWinnerIndicator d-none">
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
					</span>
				</div>
				<div class="ShootoutResult_Center">
					&nbsp;
				</div>
				<div class="ShootoutResult_Right">
					<span id="Shootout_Result_Right">0</span>
					<span id="ShootoutWinnerRight" class="ShootoutWinnerIndicator d-none">
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
					</span>
				</div>
			</div>
		</div>
	</div>
</div>
`;

const FS_BoardShootoutShot = (data) => `
<div class="ShootoutShot">
	<div class="ShootoutShotHeader">
		<div class="ShootoutShotHeader_Count">
			<span id="${data['ShotCountID']}">${data['ShotCount']}</span>
		</div>
	</div>
	<div class="ShootoutShotBody">
		<div class="ShootoutShotBodyBox">
			<div class="ShootoutShot_Left">
				<span id="ShootoutShot_${data['ShotCount']}_Left_Hit" class="${data['Shot_Left_Hit']}">
					<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
				</span>
				<span id="ShootoutShot_${data['ShotCount']}_Left_Past" class="${data['Shot_Left_Past']}">
					<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
				</span>
				<span id="ShootoutShot_${data['ShotCount']}_Left_Empty" class="${data['Shot_Left_Empty']}">
					<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
				</span>
			</div>
			<div class="ShootoutShot_Center">
				&nbsp;
			</div>
			<div class="ShootoutShot_Right">
				<span id="ShootoutShot_${data['ShotCount']}_Right_Hit" class="${data['Shot_Right_Hit']}">
					<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
				</span>
				<span id="ShootoutShot_${data['ShotCount']}_Right_Past" class="${data['Shot_Right_Past']}">
					<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
				</span>
				<span id="ShootoutShot_${data['ShotCount']}_Right_Empty" class="${data['Shot_Right_Empty']}">
					<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
				</span>
			</div>
		</div>
	</div>
</div>`;
/* ################################################################################################
    Переменные:
        1) ${data['NamePlayer1']}  - Название первой команды
        2) ${data['NamePlayer2']}  - Название второй команды
        3) ${data['CountPlayer1']} - Счёт первой команды
        4) ${data['CountPlayer2']} - Счёт первой команды
        5) ${data['Period']}       - Период
        6) ${data['Timer']}        - Оставшееся время до окончания периода
        7) ${data['DeletePlayerLeft1Count']} - 
        8) ${data['DeletePlayerLeft1Time']}  - 
*/
const FS_BoardShootout_1_5 = (data) => `
<div id="boardShootout_1_5" class="cl_boardShootout_1_5">
    <div id="DeletePlayerOneLineBlock" class="cl_boardShootoutPowerPlay">
        <div class="ShootoutShootoutPowerPlayScores">
            <div class="ShootoutShootoutPowerPlayScores_Text"><span id="ShootoutShootoutPowerPlayScores_Text_PowerPlay">SHOOTOUT</span></div>
        </div>
    </div>
	<div class="ShootoutScores">
		<div class="ShootoutLayer1">
			<div class="ShootoutLinePlayerLeft">
				<div id="ShootoutTeamLeftLogo">&nbsp;</div><div id="ShootoutTeamLeftShortName">${data['TeamLeftShortName']}</div>
			</div>
			<div class="ShootoutLinePlayerRight">
				<div id="ShootoutTeamRightLogo">&nbsp;</div><div id="ShootoutTeamRightShortName">${data['TeamRightShortName']}</div>
			</div>
		</div>
	</div>
	<div class="ShootoutLayer2">
		<div class="ShootoutLayer2_0">
			<div class="ShootoutLayer2_0_1">
				1
			</div>
		</div>
		<div class="ShootoutLayer2_1">
			<div class="ShootoutLayer2_1_1">
				<div class="ShootoutLayer2_Left">
					<span id="ShootoutLayer2_Left_Hit" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
					</span>
					<span id="ShootoutLayer2_Left_Past" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
					</span>
					<span id="ShootoutLayer2_Left_Empty" class="">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
					</span>
				</div>
				<div class="ShootoutLayer2_Center">
					<hr>
				</div>
				<div class="ShootoutLayer2_Right">
					<span id="ShootoutLayer2_Right_Hit" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
					</span>
					<span id="ShootoutLayer2_Right_Past" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
					</span>
					<span id="ShootoutLayer2_Right_Empty" class="">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
					</span>
				</div>
			</div>
		</div>
	</div>
	<div class="ShootoutLayer3">
		<div class="ShootoutLayer3_0">
			<div class="ShootoutLayer3_0_1">
				2
			</div>
		</div>
		<div class="ShootoutLayer3_1">
			<div class="ShootoutLayer3_1_1">
				<div class="ShootoutLayer3_Left">
					<span id="ShootoutLayer3_Left_Hit" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
					</span>
					<span id="ShootoutLayer3_Left_Past" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
					</span>
					<span id="ShootoutLayer3_Left_Empty" class="">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
					</span>
				</div>
				<div class="ShootoutLayer3_Center">
					<hr>
				</div>
				<div class="ShootoutLayer3_Right">
					<span id="ShootoutLayer3_Right_Hit" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
					</span>
					<span id="ShootoutLayer3_Right_Past" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
					</span>
					<span id="ShootoutLayer3_Right_Empty" class="">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
					</span>
				</div>
			</div>
		</div>
	</div>
	<div class="ShootoutLayer4">
		<div class="ShootoutLayer4_0">
			<div class="ShootoutLayer4_0_1">
				3
			</div>
		</div>
		<div class="ShootoutLayer4_1">
			<div class="ShootoutLayer4_1_1">
				<div class="ShootoutLayer4_Left">
					<span id="ShootoutLayer4_Left_Hit" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
					</span>
					<span id="ShootoutLayer4_Left_Past" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
					</span>
					<span id="ShootoutLayer4_Left_Empty" class="">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
					</span>
				</div>
				<div class="ShootoutLayer4_Center">
					<hr>
				</div>
				<div class="ShootoutLayer4_Right">
					<span id="ShootoutLayer4_Right_Hit" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
					</span>
					<span id="ShootoutLayer4_Right_Past" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
					</span>
					<span id="ShootoutLayer4_Right_Empty" class="">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
					</span>
				</div>
			</div>
		</div>
	</div>
	<div class="ShootoutLayer5">
		<div class="ShootoutLayer5_0">
			<div class="ShootoutLayer5_0_1">
				4
			</div>
		</div>
		<div class="ShootoutLayer5_1">
			<div class="ShootoutLayer5_1_1">
				<div class="ShootoutLayer5_Left">
					<span id="ShootoutLayer5_Left_Hit" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
					</span>
					<span id="ShootoutLayer5_Left_Past" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
					</span>
					<span id="ShootoutLayer5_Left_Empty" class="">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
					</span>
				</div>
				<div class="ShootoutLayer5_Center">
					<hr>
				</div>
				<div class="ShootoutLayer5_Right">
					<span id="ShootoutLayer5_Right_Hit" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
					</span>
					<span id="ShootoutLayer5_Right_Past" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
					</span>
					<span id="ShootoutLayer5_Right_Empty" class="">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
					</span>
				</div>
			</div>
		</div>
	</div>
	<div class="ShootoutLayer6">
		<div class="ShootoutLayer6_0">
			<div class="ShootoutLayer6_0_1">
				5
			</div>
		</div>
		<div class="ShootoutLayer6_1">
			<div class="ShootoutLayer6_1_1">
				<div class="ShootoutLayer6_Left">
					<span id="ShootoutLayer6_Left_Hit" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
					</span>
					<span id="ShootoutLayer6_Left_Past" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
					</span>
					<span id="ShootoutLayer6_Left_Empty" class="">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
					</span>
				</div>
				<div class="ShootoutLayer6_Center">
					<hr>
				</div>
				<div class="ShootoutLayer6_Right">
					<span id="ShootoutLayer6_Right_Hit" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
					</span>
					<span id="ShootoutLayer6_Right_Past" class="d-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
					</span>
					<span id="ShootoutLayer6_Right_Empty" class="">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
					</span>
				</div>
			</div>
		</div>
	</div>
	<div class="ShootoutLayer7">
		<div class="ShootoutLayer7_0">
			<div class="ShootoutLayer7_0_1">
				TOTAL
			</div>
		</div>
		<div class="ShootoutLayer7_1">
			<div class="ShootoutLayer7_1_1">
				<div id="Shootout_Result_Left" class="ShootoutLayer7_Left">
					0
				</div>
				<div class="ShootoutLayer7_Center">
					<hr>
				</div>
				<div id="Shootout_Result_Right" class="ShootoutLayer7_Right">
					0
				</div>
			</div>
		</div>
	</div>
</div>`;
/* ################################################################################################
    Переменные:
        1) ${data['']} - Название первой команды
        2) ${data['']} - Название второй команды
        3) ${data['']} - Счёт первой команды
        4) ${data['']} - Счёт первой команды
        5) ${data['']} - Период
        6) ${data['']} - Оставшееся время до окончания периода
        7) ${data['']} - 
        8) ${data['']} - 
*/
const FS_BoardFinalResultBottom = (data) => `
<div id="boardFinalResultBottom" class="cl_FinalResultBottomWrap">
	<div class="cl_FinalResultBottom_Layer2_1"></div>
	<div class="cl_FinalResultBottom_Layer2_2"></div>
	<div class="cl_FinalResultBottom_Layer2_3">
		<div class="cl_FinalResultBottom_Layer2_3_1">
			<div class="cl_boardFinalResultBottom__PlayerLeftLogo" id="TeamLeftLogo"></div>
			<div class="cl_boardFinalResultBottom__PlayerLeftName">${data['PlayerLeft-FullName']}</div>
			<div class="cl_boardFinalResultBottom__PlayerLeftPlace">${data['PlayerLeft-Place']}</div>
			<div class="cl_boardFinalResultBottom__PlayerRightLogo" id="TeamRightLogo"></div>
			<div class="cl_boardFinalResultBottom__PlayerRightName">${data['PlayerRight-FullName']}</div>
			<div class="cl_boardFinalResultBottom__PlayerRightPlace">${data['PlayerRight-Place']}</div>
		</div>
		<div class="cl_FinalResultBottom_Layer2_3_2">
			<div class="cl_boardFinalResultBottom__PeriodNumber">
				<div class="cl_boardFinalResultBottom__PeriodNumber__Top">
					<div class="cl_boardFinalResultBottom__PlayerLeftCount">${data['CountLeft']}</div>
					<div class="cl_boardFinalResultBottom__PlayerCountRazdel"></div>
					<div class="cl_boardFinalResultBottom__PlayerRightCount">${data['CountRight']}</div>
				</div>
				<div class="cl_boardFinalResultBottom__PeriodNumber__Bottom">Final Result</div>
			</div>
		</div>
	</div>
</div>`;
/* ################################################################################################
    Переменные:
        1) ${data['NamePlayer1']}  - Название первой команды
        2) ${data['NamePlayer2']}  - Название второй команды
        3) ${data['CountPlayer1']} - Счёт первой команды
        4) ${data['CountPlayer2']} - Счёт первой команды
        5) ${data['Period']}       - Период
        6) ${data['Timer']}        - Оставшееся время до окончания периода
        7) ${data['DeletePlayerLeft1Count']} - 
        8) ${data['DeletePlayerLeft1Time']}  - 
*/
const FS_BoardPause = (data) => `
<div id="boardPause" class="cl_PauseWrap">
    <div class="cl_Pause">
        <div class="cl_Pause_Layer1">
            <div class="cl_Pause_Layer2_1"></div>
            <div class="cl_Pause_Layer2_2"></div>
            <div class="cl_Pause_Layer2_3"></div>
            <div class="cl_Pause_Layer3"></div>
            <div class="cl_Pause_Layer6">
                <div id="TeamLeftLogo" class="cl_Pause_Layer6_1"></div>
                <div id="TeamRightLogo" class="cl_Pause_Layer6_2"></div>
            </div>
            <div class="cl_Pause_Layer10">BREAK<br><div id="PauseIDTime">${data['Timer']}</div></div>
            <div class="cl_Pause_Layer7">
                <div class="cl_Pause_Layer7_Left">
                    <div id="PauseClassPlayerLeftName">${data['PlayerLeftName']}</div>
                </div>
                <div class="cl_Pause_Layer7_Right">
                    <div id="PauseClassPlayerRightName">${data['PlayerRightName']}</div>
                </div>
            </div>
            
            <div class="cl_Pause_Layer8">${data['GameName']}</div>
            <div class="cl_Pause_Layer9">${data['GamePlace']}, ${data['GameCity']}</div>
			<div id="LigaLogo" class="cl_Pause_Layer11"></div>
        </div>
        <div class="cl_Pause_Layer4_1"></div>
        <div class="cl_Pause_Layer4_2"></div>
    </div>
</div>`;
