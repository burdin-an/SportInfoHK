const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function read(file) {
	return fs.readFileSync(path.join(__dirname, '../html', file), 'utf8');
}

function loadPage(page) {
	const context = vm.createContext({ console });
	vm.runInContext(read('js/vue.global.prod.js'), context);
	vm.runInContext(read('admin/js/EventLeagueFilter.js'), context);
	const app = vm.runInContext(read('admin/js/' + page + '.js').split('Vue.createApp(')[0] + '\nAdminApp', context);
	// Подключаем только состояние Vue, без браузера и WebSocket.
	const renderer = context.Vue.createRenderer({ createComment() { return {}; }, insert() {} });
	const state = renderer.createApp({ ...app, mounted() {}, render() {} }).mount({});
	return { context, state };
}

for (const [page, method, action] of [
	['Teams', 'createTeamList', 'CreateTeamList'],
	['Events', 'createEvent', 'CreateEvent']
]) {
	test(page + ' — создание передаёт лигу и сохраняет фильтр', () => {
		const { state } = loadPage(page);
		const sent = [];
		state.SendOrGetData = (name, data) => sent.push([name, data.Value.GameLeague]);
		for (const league of [null, 'ВХЛ', 'Своя лига', '']) {
			state.leagueFilter = league;
			state[method]();
			assert.deepEqual(sent.pop(), [action, league]);
			assert.equal(state.leagueFilter, league);
		}
	});
}

test('Глоссарий совпадает с подсказками и выделяет выбранную лигу', () => {
	const { state, context } = loadPage('Events');
	const leagues = Object.keys(state.leagueGlossary);
	assert.deepEqual(leagues, [...state.teamLeagues]);
	assert.deepEqual(leagues, [...loadPage('Teams').state.teamLeagues]);
	assert.equal(state.leagueGlossary.СХК, 'Следж-хоккейный клуб');
	const block = read('admin/Events.html').match(/<details[^>]*>\s*<summary[^>]*>Глоссарий лиг[\s\S]*?<\/details>/)[0];
	const render = context.Vue.compile(block);
	for (const league of [...leagues, 'Своя лига']) {
		state.Event.GameLeague = league;
		const entries = render(state, []).children[1].children[0].children;
		const selected = entries.filter(entry => entry.props.class.includes('bg-primary'));
		assert.deepEqual(Array.from(selected, entry => entry.key), leagues.includes(league) ? [league] : []);
	}
});

test('Лиги команд и смена лиги мероприятия', () => {
	const { state, context } = loadPage('Events');
	const teams = loadPage('Teams').state;
	teams.TeamsList = state.Teams = {
		a: { Name: 'А', GameLeague: 'ЮХЛ' }, b: { Name: 'Б', GameLeague: 'ЮХЛ' },
		c: { Name: 'В', GameLeague: 'Своя лига' }, d: { Name: 'Г' }
	};
	assert.deepEqual([...teams.teamLeagues], [...state.teamLeagues]);
	assert.ok(teams.teamLeagues.includes('Своя лига'));
	state.Event = {
		GameLeague: 'ЮХЛ', GameDate: '01.02.2026', GameTime: '12:00',
		PlayerLeft: { UID: 'a' }, PlayerRight: { UID: 'b' }
	};
	const html = read('admin/Events.html');
	const selects = html.match(/<select v-model="Event.Player(?:Left|Right).UID"[\s\S]*?<\/select>/g);
	assert.equal(selects.length, 2);
	for (const select of selects) {
		const options = context.Vue.compile(select, { decodeEntities: text => text })(state, []).children.at(-1).children;
		assert.deepEqual(Array.from(options, option => option.props.value), ['a', 'b']);
	}
	state.Event.GameLeague = 'Своя лига';
	state.changeLeague();
	assert.deepEqual(Object.keys(state.leagueTeams), ['c']);
	assert.equal(state.Event.PlayerLeft.UID, '');
	assert.equal(state.Event.PlayerRight.UID, '');
	assert.equal(state.Event.EventName, '2026.02.01 12:00  - ');
	state.Event.PlayerLeft.UID = 'c';
	state.changeTeamLeft();
	state.Event.GameLeague = '';
	state.changeLeague();
	assert.equal(state.Event.PlayerLeft.UID, 'c');
	assert.deepEqual(Object.keys(state.leagueTeams), ['a', 'b', 'c', 'd']);
});

test('Команды — все лиги, без лиги и конкретная лига', () => {
	const { state, context } = loadPage('Teams');
	state.TeamsList = {
		old: {}, empty: { GameLeague: '' }, spaces: { GameLeague: '  ' },
		a: { GameLeague: 'ЮХЛ' }, b: { GameLeague: 'ЮХЛ' }, c: { GameLeague: 'Своя лига' }
	};
	const html = read('admin/Teams.html');
	const filter = html.match(/<select v-model="leagueFilter"[\s\S]*?<\/select>/)[0];
	const select = context.Vue.compile(filter)(state, []);
	const change = select.props['onUpdate:modelValue'];
	const keys = () => Object.keys(state.filteredRows);
	assert.deepEqual(keys(), Object.keys(state.TeamsList));
	assert.deepEqual([...state.leagueOptions], ['Своя лига', 'ЮХЛ']);
	state.TeamSelected = 'a';
	state.Team = { Key: 'a', GameLeague: 'ЮХЛ' };
	state.SendOrGetData = () => assert.fail('Скрытая команда недоступна для записи');
	change(select.children[1].props.value);
	assert.deepEqual(keys(), ['old', 'empty', 'spaces']);
	assert.equal(state.teamVisible, false);
	state.saveTeamList();
	state.deleteTeamList();
	change('ЮХЛ');
	assert.deepEqual(keys(), ['a', 'b']);
	assert.equal(state.teamVisible, true);
	change(select.children[0].props.value);
	assert.deepEqual(keys(), Object.keys(state.TeamsList));
});

for (const page of ['Events', 'index']) {
	test(page + ' — фильтр мероприятий по лиге', async () => {
		const { context, state } = loadPage(page);
		state.EventsList = {
			0: { Name: 'Мероприятий нет' },
			old: {}, empty: { GameLeague: '' }, spaces: { GameLeague: '  ' },
			a: { GameLeague: 'МХЛ' }, b: { GameLeague: 'МХЛ' }, c: { GameLeague: 'Своя лига' }
		};
		const keys = () => Object.keys(state.filteredEvents);
		const all = ['old', 'empty', 'spaces', 'a', 'b', 'c'];
		assert.deepEqual(keys(), all);
		assert.deepEqual([...state.leagueOptions], ['МХЛ', 'Своя лига']);
		const html = read('admin/' + page + '.html');
		const filter = html.match(/<select v-model="leagueFilter"[\s\S]*?<\/select>/)[0];
		const select = context.Vue.compile(filter)(state, []);
		const change = select.props['onUpdate:modelValue'];
		change(select.children[1].props.value);
		assert.deepEqual(keys(), ['old', 'empty', 'spaces']);
		change('МХЛ');
		assert.deepEqual(keys(), ['a', 'b']);
		state.EventSelectedUID = 'c';
		if (page === 'index') {
			state.SendData = () => assert.fail('Скрытый матч нельзя отправить');
			state.changeCurrentEvent();
		} else {
			state.EventSelected = 'c';
			state.EventSelectedLoad = 1;
			state.Event = { UID: 'c' };
			assert.ok(!state.editorVisible);
		}
		change(select.children[0].props.value);
		assert.deepEqual(keys(), all);
		if (page === 'Events') assert.ok(state.editorVisible);
		change('Своя лига');
		assert.deepEqual(keys(), ['c']);
		delete state.EventsList.c;
		await context.Vue.nextTick();
		assert.equal(state.leagueFilter, null);
	});
}
