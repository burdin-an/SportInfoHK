// Запуск через node --test tests/panel.js. Сеть и файлы матчей не используются.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');

function client(file) {
	const sent = [];
	class Socket {
		static OPEN = 1;
		readyState = Socket.OPEN;
		send(json) { sent.push(JSON.parse(json)); }
	}
	let app;
	const context = {
		Vue: {createApp(options) { app = options; return {mount() {}}; }},
		WebSocket: Socket, WebSocketURL: 'mock', TypeList: [{Key: 0}, {Key: 'OBS'}],
		setTimeout() {}, clearTimeout() {}
	};
	vm.runInNewContext(readFileSync(join(__dirname, '../html', file), 'utf8'), context, {filename: file});
	const ui = Object.assign(app.data(), app.methods, {$nextTick() {}});
	for (const [key, get] of Object.entries(app.computed)) Object.defineProperty(ui, key, {get});
	app.mounted.call(ui);
	ui.socket.onopen();
	assert.equal(sent.shift().Action, 'GetCurrentEvent');
	const receive = msg => ui.socket.onmessage({data: JSON.stringify(msg)});
	const team = {Players: [7, 8, 9].map(Key => ({Key, FullName: 'Player ' + Key}))};
	receive({dAction: 'ListCurrentEvent', Event: {
		UID: 'demo', PlayerLeft: team, PlayerRight: team, ScoreMode: 'auto',
		Score: {Left: 1, Right: 0}, Timer: {Min: 8, Sec: 3}
	}});
	return {ui, sent, receive};
}

test('Тренер — подготовка имени и отправка команды для обеих сторон', () => {
	const {ui, sent} = client('admin/js/Panel.js');
	ui.TypeSelected = 1;
	for (const side of ['Left', 'Right']) {
		ui['Player' + side] = {Trainer: '  '};
		assert.equal(ui.historyTeams.find(team => team.side === side).trainer, '');
		ui['Player' + side].Trainer = ' Тренер ' + side;
		assert.equal(ui.historyTeams.find(team => team.side === side).trainer, 'Тренер ' + side);
		ui.SendData('ShowBoardTeamTrainer', side);
		assert.deepEqual(sent.shift(), {Action: 'ShowBoardTeamTrainer', TeamPosition: side,
			Value: false, EventUID: 'demo', Board: 'OBS'});
	}
});

test('Игрок — поиск по обеим командам и показ по номеру', () => {
	const {ui, sent} = client('admin/js/Panel.js');
	ui.TypeSelected = 1;
	ui.PlayerRight = {Players: [{Key: 7, FullName: 'Иванов'}, {Key: 999, FullName: 'Резерв'}]};
	ui.playerSearch = '  иВан ';
	assert.equal(ui.playerTeams[0].players.length, 0);
	assert.equal(ui.playerTeams[1].players.length, 1);
	ui.playerSearch = '7';
	for (const team of ui.playerTeams) {
		assert.equal(team.players.length, 1);
		ui.SendData('ShowBoardTeamPlayer', team.side, team.players[0].Key);
		assert.deepEqual(sent.shift(), {Action: 'ShowBoardTeamPlayer', TeamPosition: team.side,
			Value: 7, EventUID: 'demo', Board: 'OBS'});
	}
	ui.playerSearch = '';
	assert.equal(ui.playerTeams[1].players.length, 1);
});

const goal = {ID: 4, Team: 'Left', Num: null, Assists: [], GameMin: 5, GameSec: 9};
test('Буллиты — отметка, автоматический переход и отмена последнего броска', () => {
	for (const mode of [3, 5]) {
		const {ui, sent, receive} = client('admin/js/Panel.js');
		ui.TypeSelected = 1;
		const series = {Mode: mode, First: 'Right', CurrentPair: 1, NextSide: 'Right', Left: [], Right: []};
		const sync = () => receive({dAction: 'ShowBoardShootoutUpdate', UID: 'demo', Shootout: series});
		sync();
		ui.undoShot();
		assert.equal(sent.length, 0);
		ui.recordShot('Right', 1, 2);
		ui.recordShot('Right', 1, 1);
		assert.equal(sent.length, 1);
		assert.equal(sent.shift().Value, '1-2');
		series.Right = [0];
		series.NextSide = 'Left';
		sync();
		assert.equal(ui.nextShooter, 'Left');
		ui.recordShot('Left', 1, 1);
		assert.equal(sent.shift().Value, '1-1');
		series.Left = [1];
		series.NextSide = 'Right';
		series.CurrentPair = 2;
		sync();
		assert.equal(ui.nextShooter, 'Right');
		assert.equal(ui.shootoutPair, 2);
		ui.undoShot();
		ui.undoShot();
		assert.equal(sent.length, 1);
		assert.equal(sent.shift().Value, '1-0');
		series.Left = Array(mode).fill(0);
		series.Right = Array(mode).fill(0);
		series.CurrentPair = mode + 1;
		series.NextSide = 'Right';
		sync();
		ui.undoShot();
		const undo = sent.shift();
		assert.equal(undo.TeamPosition, 'Left');
		assert.equal(undo.Value, mode + '-0');
	}
});

test('Буллиты — пульт следует очереди PHP и сохраняет номер пары при исправлении', () => {
	const {ui, sent, receive} = client('admin/js/Panel.js');
	ui.TypeSelected = 1;
	for (const mode of [3, 5]) {
		const series = {Mode: mode, First: 'Right', CurrentPair: mode + 1, NextSide: 'Right',
			NextRound: mode + 1, Left: Array(mode).fill(0), Right: Array(mode).fill(0)};
		const sync = () => receive({dAction: 'ShowBoardShootoutUpdate', UID: 'demo', Shootout: series});
		sync();
		assert.equal(ui.shootoutFirst, 'Right');
		assert.equal(ui.nextShooter, series.NextSide);
		ui.recordShot('Left', mode + 1, 1);
		assert.equal(sent.length, 0);
		ui.recordShot('Right', mode + 1, 2);
		assert.deepEqual(sent.shift(), {Action: 'ShowBoardShootoutUpdate', Value: (mode + 1) + '-2',
			Board: 'OBS', TeamPosition: 'Right', EventUID: 'demo'});
		series.Winner = 'Right';
		sync();
		assert.equal(ui.nextShooter, null);
		ui.recordShot('Right', 1, 0);
		assert.equal(sent.shift().Value, '1-0');
	}
});
test('Буллиты — после ничьей доступна следующая пара, при смене матча серия сбрасывается', () => {
	const {ui, receive} = client('admin/js/Panel.js');
	for (const mode of [3, 5]) {
		const shots = Array(mode).fill(0);
		receive({dAction: 'ShowBoardShootoutUpdate', UID: 'demo', Shootout: {
			Mode: mode, Round: mode, NextRound: mode + 1, Left: shots, Right: shots
		}});
		assert.equal(ui.ShootoutColumnCount, mode + 1);
		assert.equal(ui.shootoutShots.Right[0], 0);
	}
	receive({dAction: 'ListCurrentEvent', Event: {UID: 'other'}});
	assert.equal(ui.ShootoutColumnCount, 3);
	assert.equal(ui.shootoutShots.Left.length, 0);
});
for (const assists of [[], [7], [7, 8]]) {
	test('Комментатор, число ассистентов — ' + assists.length, () => {
		const {ui, sent, receive} = client('js/GoalAdd.js');
		receive({dAction: 'ShowBoardGoal2', UID: 'demo', GoalHistory: [goal]});
		assert.equal(ui.form.time, '05:09');
		assists.forEach((num, i) => { ui.form.numbers[i] = num; });
		ui.form.numbers[2] = 9;
		ui.form.strength = 'ES';
		ui.save();
		ui.save();
		assert.equal(sent.length, 1);
		assert.equal(sent[0].Action, 'EditGoalHistory');
		assert.equal(sent[0].EventUID, 'demo');
		assert.equal(sent[0].TeamPosition, 'Left');
		assert.deepEqual(sent[0].Value, {
			ID: 4, Num: 9, Assists: assists, GameMin: 5, GameSec: 9,
			Score: {Left: 1, Right: 0}, Strength: 'ES'
		});
		receive({dAction: 'GoalHistoryChanged', UID: 'demo', GoalHistory: [{...goal, ...sent[0].Value}]});
		receive({dAction: 'GoalSaved', UID: 'demo'});
		assert.equal(ui.form, null);
	});
}

test('Удаление черновика на другом пульте блокирует сохранение', () => {
	const {ui, sent, receive} = client('js/GoalAdd.js');
	receive({dAction: 'ShowBoardGoal', UID: 'demo', GoalHistory: [goal]});
	ui.form.numbers[2] = 9;
	receive({dAction: 'GoalHistoryChanged', UID: 'demo', GoalHistory: []});
	ui.save();
	assert.equal(sent.length, 0);
	assert.ok(ui.error);
});

test('Пульт сохраняет роли игроков и отправляет штраф отдельно', () => {
	const {ui, sent, receive} = client('admin/js/Panel.js');
	ui.TypeSelected = 1;
	receive({dAction: 'GoalHistoryChanged', UID: 'other', GoalHistory: [goal]});
	assert.equal(ui.GoalHistory.length, 0);
	ui.editGoal('Left', {...goal, Num: 9, Assists: [7, 8], Score: {Left: 1, Right: 0}, Strength: 'PP'});
	ui.saveGoal();
	assert.equal(sent[0].Value.Num, 9);
	assert.deepEqual(sent[0].Value.Assists, [7, 8]);
	assert.equal(sent[0].Value.Strength, 'PP');
	ui.penaltyForm.Right = {num: 7, time: '00:00'};
	ui.addPenalty('Right');
	assert.equal(sent.length, 1);
	ui.penaltyForm.Right.time = '02:00';
	ui.addPenalty('Right');
	assert.equal(sent[1].Action, 'AddPowerPlayHistory');
	assert.equal(sent[1].TeamPosition, 'Right');
	assert.deepEqual(sent[1].Value, {Num: 7, Min: 2, Sec: 0});
});
