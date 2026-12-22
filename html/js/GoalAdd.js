'use strict';

const goalApp = {
	data() {
		return {
			socket: null, retry: null, timeout: null, ready: false, saving: false,
			status: 'Подключение…', uid: null, finished: false,
			teams: [], score: {}, timer: {}, period: null, history: [],
			form: null, original: '', notice: '', error: ''
		};
	},
	computed: {
		activeTeam() { return this.teamFor(this.form?.Team); },
		pending() { return this.history.filter(goal => !goal.Num); },
		changed() {
			if (!this.form?.ID) return false;
			const current = this.history.find(goal => goal.ID === this.form.ID);
			return JSON.stringify(current) !== this.form.source;
		}
	},
	methods: {
		teamFor(side) { return this.teams.find(team => team.side === side); },
		playerName(side, num) {
			const player = this.teamFor(side).players.find(p => p.num === Number(num));
			return '№ ' + num + ' · ' + (player?.name || 'Нет в составе');
		},
		validScore(score) {
			return ['Left', 'Right'].every(side => score?.[side] != null && score[side] !== '' && score[side] >= 0);
		},
		copyScore(score) {
			return this.validScore(score) ? {Left: Number(score.Left), Right: Number(score.Right)} : {Left: '', Right: ''};
		},
		scoreText(score) { return this.validScore(score) ? score.Left + ' : ' + score.Right : '—'; },
		periodText(period) { return period > 0 ? period + ' период' : 'Период —'; },
		timeText(min, sec) {
			return min >= 0 && sec >= 0 ? [min, sec].map(n => String(n).padStart(2, '0')).join(':') : '—';
		},
		openGoal(goal, automatic = false) {
			if (this.form && JSON.stringify(this.form) !== this.original &&
				!confirm('Открыть запись заново? Несохранённые изменения будут потеряны.')) return;
			const time = goal.ID ? this.timeText(goal.GameMin, goal.GameSec) : this.timeText(this.timer.Min, this.timer.Sec);
			const score = goal.Score || this.score;
			this.form = {
				ID: goal.ID, Team: goal.Team, source: JSON.stringify(goal),
				strength: goal.Strength || '',
				numbers: [goal.Assists?.[0] || '', goal.Assists?.[1] || '', goal.Num || ''],
				time: time === '—' ? '' : time,
				score: this.copyScore(score)
			};
			this.original = JSON.stringify(this.form);
			this.error = '';
			if (!automatic) {
				this.notice = '';
				this.$nextTick(() => this.$refs.editor.scrollIntoView({block: 'nearest'}));
			}
		},
		cancel() {
			this.form = null;
			this.error = '';
		},
		save() {
			if (!this.ready || this.saving || this.finished || this.changed || this.socket.readyState !== WebSocket.OPEN) return;
			const {ID, Team, numbers, time, score} = this.form;
			const [GameMin, GameSec] = time.split(':').map(Number);
			this.saving = true;
			this.error = '';
			this.socket.send(JSON.stringify({
				Action: ID ? 'EditGoalHistory' : 'AddGoalHistory', EventUID: this.uid,
				TeamPosition: Team, Board: 'OBS',
				Value: {ID, Num: numbers[2], Assists: numbers.slice(0, 2).filter(Boolean), GameMin, GameSec, Score: score, Strength: this.form.strength}
			}));
			this.watchResponse();
		},
		updateHistory(entries) {
			const previous = this.history;
			this.history = entries.slice().reverse();
			if (this.saving || this.finished) return;
			if (this.changed) {
				this.error = 'Запись изменена или удалена на другом пульте. Откройте её заново из истории или нажмите «Отмена».';
			}
			const draft = this.pending.find(goal => !previous.some(old => old.ID === goal.ID));
			if (draft && !this.form) this.openGoal(draft, true);
			else if (draft) this.notice = 'Появился новый черновик. Выберите его в истории после завершения ввода.';
		},
		loadMatch(event) {
			if (event.UID !== this.uid) {
				this.cancel();
				this.history = [];
				this.notice = '';
				this.saving = false;
			}
			this.uid = event.UID;
			this.teams = ['Left', 'Right'].map(side => {
				const team = event['Player' + side] || {};
				return {
					side, logo: team.Logo, full: team.FullName,
					name: team.ShortName || team.FullName || (side === 'Left' ? 'Хозяева' : 'Гости'),
					players: Object.values(team.Players || {}).filter(p => p?.Key > 0 && p.Key < 999)
						.map(p => ({num: Number(p.Key), name: p.FullName || p.ShortName}))
						.sort((a, b) => a.num - b.num)
				};
			});
			this.ready = true;
			this.status = 'Подключено';
			if (!this.saving) clearTimeout(this.timeout);
			this.updateMatch(event);
		},
		updateMatch(event) {
			this.timer = event.Timer || {};
			this.period = event.Period;
			this.score = event.Score || {};
			this.finished = Number(event.GameOver) === 1 && Number(event.GameOverTemp) === 1;
			if (this.finished) this.cancel();
			this.updateHistory(event.GoalHistory || []);
		},
		receive(msg) {
			switch (msg.dAction) {
				case 'ChangeCurrentEvent':
					this.requestMatch();
					break;
				case 'ListCurrentEvent':
				case 'ScoreModeChanged':
					this.loadMatch(msg.Event || {});
					break;
				case 'UpdateScore':
					if (this.ready && msg.EventDB?.UID === this.uid) this.updateMatch(msg.EventDB);
					break;
				case 'ShowBoardGoal':
				case 'ShowBoardGoal2':
				case 'GoalHistoryChanged':
					if (this.ready && msg.UID === this.uid && Array.isArray(msg.GoalHistory)) this.updateHistory(msg.GoalHistory);
					break;
				case 'GoalSaved':
					if (!this.saving || msg.UID !== this.uid) return;
					clearTimeout(this.timeout);
					this.saving = false;
					this.cancel();
					this.notice = 'Гол сохранён в истории матча.';
					if (this.pending.length) this.openGoal(this.pending[0], true);
					break;
				case 'GoalError':
					clearTimeout(this.timeout);
					this.saving = false;
					this.error = msg.Message;
					break;
			}
		},
		watchResponse() {
			clearTimeout(this.timeout);
			this.timeout = setTimeout(() => this.socket.close(), 10000);
		},
		requestMatch() {
			this.ready = false;
			this.status = 'Загрузка матча…';
			this.socket.send(JSON.stringify({Action: 'GetCurrentEvent', Board: 'OBS', Value: false}));
			this.watchResponse();
		},
		connect() {
			const socket = new WebSocket(WebSocketURL);
			this.socket = socket;
			socket.onopen = () => this.requestMatch();
			socket.onmessage = ({data}) => this.receive(JSON.parse(data));
			socket.onclose = () => {
				clearTimeout(this.timeout);
				this.ready = false;
				this.status = 'Нет связи · Переподключение…';
				if (this.saving) {
					this.saving = false;
					this.error = 'Нет подтверждения сохранения. Проверьте историю перед повторным вводом.';
				}
				this.retry = setTimeout(() => this.connect(), 2000);
			};
		}
	},
	mounted() { this.connect(); },
	beforeUnmount() {
		clearTimeout(this.retry);
		clearTimeout(this.timeout);
		this.socket.onclose = null;
		this.socket.close();
	}
};

Vue.createApp(goalApp).mount('#goals');
