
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
 * @version   1.0.1
 */
const AdminApp = {
	data() {
		return {
			connected: false,
			socket: null,
			reconnectTimer: null,
			ScoreMode: null,
			EventUID: null,
			Score: {},
			PowerPlayHistory: [],
			GoalHistory: [],
			showingGoals: false,
			playerSearch: '',
			goalForm: null,
			goalSaving: false,
			gameTime: '',
			allGoals: false,
			goalError: '',
			penaltyForm: {Left: {num: '', time: '02:00'}, Right: {num: '', time: '02:00'}},
			penaltyError: '',
			TypeSelected: 0,
			TypeList: TypeList,
			PlayerLeft: [],
			PlayerRight: [],
			PlayerLeftName: '',
			PlayerRightName: '',
			ShootoutMode: 3,
			ShootoutRound: 1,
			shootoutResult: {Left: 0, Right: 0},
			shootoutShots: {Left: [], Right: []},
			shootoutError: '',
			shotPending: false,
			series: {},
		}
	},
	computed: {
		historyTeams() {
			return ['Left', 'Right'].map(side => {
				const team = this['Player' + side];
				const players = Object.values(team.Players || {}).filter(p => p?.Key > 0 && p.Key < 999);
				return {side, trainer: String(team.Trainer || '').trim(), name: team.ShortName || team.FullName || (side === 'Left' ? 'Хозяева' : 'Гости'),
					players: players.sort((a, b) => a.Key - b.Key)};
			});
		},
		playerTeams() {
			const query = this.playerSearch.trim().toLowerCase();
			return this.historyTeams.map(team => ({
				...team,
				players: team.players.filter(p => String(p.Key).includes(query) ||
					[p.FullName, p.ShortName].some(name => name?.toLowerCase().includes(query)))
			}));
		},
		goalTeam() {
			return this.historyTeams.find(team => team.side === this.goalForm?.Team);
		},
		pendingGoals() {
			return this.GoalHistory.filter(item => !item.Num).length;
		},
		historyError() {
			return this.showingGoals ? this.goalError : this.penaltyError;
		},
		recentEntries() {
			const goals = this.allGoals ? this.GoalHistory : this.GoalHistory.slice(0, 10);
			const history = this.showingGoals ? goals : this.PowerPlayHistory;
			return history.map(item => {
				const team = this.historyTeams.find(t => t.side === item.Team);
				const player = team?.players.find(p => Number(p.Key) === Number(item.Num));
				const assists = (item.Assists || []).map(num => {
					const p = team?.players.find(p => Number(p.Key) === num);
					return '№ ' + num + ' ' + (p?.ShortName || p?.FullName || '');
				});
				return {...item, teamName: team?.name, player, assists};
			});
		},
		shootoutPair() {
			return this.series.CurrentPair ?? 1;
		},
		shootoutFirst() {
			return this.series.First || 'Left';
		},
		nextShooter() {
			if (this.series.Winner || this.series.NeedsReview) return null;
			return this.series.NextSide ?? this.shootoutFirst;
		},
		lastShot() {
			const left = this.series.Taken?.Left ?? this.shootoutShots.Left.length;
			const right = this.series.Taken?.Right ?? this.shootoutShots.Right.length;
			const pair = Math.max(left, right);
			if (!pair) return null;
			const second = this.shootoutFirst === 'Left' ? 'Right' : 'Left';
			return {pair, side: left === right ? second : left > right ? 'Left' : 'Right'};
		},
		ShootoutColumnCount() {
			return Math.max(this.ShootoutMode, this.ShootoutRound);
		}
	},
    methods: {
		formatTime(min, sec) {
			if (!(min >= 0 && sec >= 0)) return '—';
			return [min, sec].map(n => String(n).padStart(2, '0')).join(':');
		},
		openPlayers() {
			this.playerSearch = '';
			this.$refs.playerDialog.showModal();
		},
		openShootout() {
			this.$refs.shootoutDialog.showModal();
			this.scrollToShot();
		},
		openHistory(goals) {
			this.showingGoals = goals;
			this.$nextTick(() => this.$refs.historyDialog.showModal());
		},
		updateHistories(event) {
			this.gameTime = this.formatTime(event.Timer?.Min, event.Timer?.Sec);
			this.GoalHistory = (event.GoalHistory || []).slice().reverse();
			this.PowerPlayHistory = (event.PowerPlayHistory || []).slice(-10).reverse();
		},
		editGoal(side, item = null) {
			this.goalError = '';
			const time = item ? this.formatTime(item.GameMin, item.GameSec) : this.gameTime;
			this.goalForm = {
				ID: item?.ID, Team: side,
				Strength: item?.Strength || '',
				players: [item?.Num || '', item?.Assists?.[0] || '', item?.Assists?.[1] || ''],
				time: time === '—' ? '' : time,
				Score: {Left: item?.Score?.Left ?? '', Right: item?.Score?.Right ?? ''}
			};
			this.$nextTick(() => this.$refs.goalEditor?.scrollIntoView({block: 'nearest'}));
		},
		saveGoal() {
			const form = this.goalForm;
			if (this.goalSaving || !this.connected) return;
			const [GameMin, GameSec] = form.time.split(':').map(Number);
			this.goalError = '';
			this.goalSaving = true;
			this.SendData(form.ID ? 'EditGoalHistory' : 'AddGoalHistory', form.Team, {
				ID: form.ID, Num: form.players[0], Assists: form.players.slice(1).filter(Boolean),
				GameMin, GameSec, Score: form.Score, Strength: form.Strength
			});
		},
		addPenalty(side) {
			const form = this.penaltyForm[side];
			const [Min, Sec] = form.time.split(':').map(Number);
			if (!Min && !Sec) {
				this.penaltyError = 'Длительность штрафа должна быть больше нуля.';
				return;
			}
			this.penaltyError = '';
			this.SendData('AddPowerPlayHistory', side, {Num: form.num, Min, Sec});
			form.num = '';
		},
		deleteEntry(item) {
			if (this.showingGoals) {
				const time = this.formatTime(item.GameMin, item.GameSec);
				if (!confirm(`Удалить гол из истории?\n${item.teamName}, ${item.Num ? 'игрок №' + item.Num : 'черновик'}, период ${item.Period}, время ${time}.\nСчёт не изменится.`)) return;
				this.goalError = '';
				this.SendData('DeleteGoalHistory', item.Team, item.ID);
				return;
			}
			const duration = this.formatTime(item.Min, item.Sec);
			const time = this.formatTime(item.GameMin, item.GameSec);
			if (!confirm(`Удалить из истории штраф №${item.ID}?\n${item.teamName}, игрок №${item.Num}, штраф ${duration}, игровое время ${time}.\nДанные на табло не изменятся.`)) return;
			this.penaltyError = '';
			this.SendData('DeletePowerPlayHistory', item.Team, item.ID);
		},
		shootoutName(side) {
			return this['Player' + side]?.ShortName || (side === 'Left' ? 'Хозяева' : 'Гости');
		},
		isNextShot(side, pair) {
			return side === this.nextShooter && pair === this.shootoutPair;
		},
		recordShot(side, pair, code) {
			if (this.shotPending || !this.connected || !side) return;
			const current = this.isNextShot(side, pair);
			if (this.shootoutShots[side][pair - 1] == null && (!current || !code)) return;
			if (!this.SendData('ShowBoardShootoutUpdate', side, pair + '-' + code)) return;
			this.shotPending = true;
		},
		undoShot() {
			const shot = this.lastShot;
			if (shot) this.recordShot(shot.side, shot.pair, 0);
		},
		scrollToShot() {
			this.$nextTick(() => {
				if (!this.$refs.shootoutDialog?.open) return;
				const cell = this.$refs.shootoutGrid?.querySelector('[aria-current="step"]');
				cell?.scrollIntoView({block: 'nearest', inline: 'center'});
			});
		},
		UpdateShootoutState(Shootout) {
			const wasPending = this.shotPending;
			this.shotPending = false;
			this.series = Shootout || {};
			this.shootoutError = '';
			this.shootoutResult = Shootout?.Result || {Left: 0, Right: 0};
			this.shootoutShots = {Left: Shootout?.Left || [], Right: Shootout?.Right || []};
			this.ShootoutMode = Number(Shootout?.Mode) === 5 ? 5 : 3;
			this.ShootoutRound = Math.max(Number(Shootout?.NextRound || Shootout?.Round) || 1,
				this.shootoutShots.Left.length, this.shootoutShots.Right.length);
			if (wasPending) this.scrollToShot();
		},
		connectWebSocket() {
			const ws = new WebSocket(WebSocketURL);
			this.socket = ws;
			ws.onopen = () => {
				this.connected = true;
				this.SendData('GetCurrentEvent');
			};
			ws.onmessage = ({data}) => {
				const msg = JSON.parse(data);
				if (msg.dAction === 'GoalError') {
					this.goalSaving = false;
					this.goalError = msg.Message;
				}
				if (msg.dAction === 'GoalSaved' && msg.UID === this.EventUID) {
					this.goalSaving = false;
					this.goalForm = null;
				}
				if (msg.dAction === 'PowerPlayError') this.penaltyError = msg.Message;
				if (msg.dAction === 'ChangeCurrentEvent') {
					this.ScoreMode = null;
					this.SendData('GetCurrentEvent');
				}
				if (msg.dAction === 'ListCurrentEvent' || msg.dAction === 'ScoreModeChanged') {
					const event = msg.Event || {};
					if (this.EventUID !== event.UID || this.ScoreMode !== event.ScoreMode) {
						this.penaltyError = '';
						this.goalError = '';
						if (this.EventUID !== event.UID) {
							this.goalForm = null;
							this.allGoals = false;
						}
						for (const side of ['Left', 'Right']) this.penaltyForm[side] = {num: '', time: '02:00'};
					}
					this.EventUID = event.UID;
					this.ScoreMode = event.ScoreMode;
					this.Score = event.Score || {};
					this.PlayerLeft = event.PlayerLeft || {};
					this.PlayerRight = event.PlayerRight || {};
					this.updateHistories(event);
					this.UpdateShootoutState(event.Shootout);
				}
				if (msg.UID === this.EventUID) {
					if (Array.isArray(msg.GoalHistory)) {
						this.GoalHistory = msg.GoalHistory.slice().reverse();
						if (this.goalForm?.ID && !this.GoalHistory.some(item => item.ID === this.goalForm.ID)) {
							this.goalForm = null;
							this.goalError = '';
						}
					}
					if (msg.dAction === 'PowerPlayHistoryChanged') this.PowerPlayHistory = msg.PowerPlayHistory.slice(-10).reverse();
				}
				if (msg.dAction === 'UpdateScore' && msg.EventDB?.UID === this.EventUID) {
					this.Score = msg.EventDB.Score;
					this.updateHistories(msg.EventDB);
				}
				if (msg.dAction === 'ShootoutError') {
					this.shotPending = false;
					this.shootoutError = msg.Message;
				}
				if (msg.Shootout && (!msg.UID || msg.UID === this.EventUID)) this.UpdateShootoutState(msg.Shootout);
			};
			ws.onclose = () => {
				this.connected = false;
				this.shotPending = false;
				this.goalSaving = false;
				this.ScoreMode = null;
				this.reconnectTimer = setTimeout(() => this.connectWebSocket(), 1000);
			};
		},
		SendData(Action, TeamPosition=false, Value=false) {
			if (this.socket?.readyState !== WebSocket.OPEN) return;
			if (Action !== 'GetCurrentEvent' && Action !== 'SetScoreMode' && this.TypeSelected == 0) {
				alert('Укажите какие титры!');
				return;
			}
			this.socket.send(JSON.stringify({
				Action, Value,
				Board: this.TypeList[this.TypeSelected].Key,
				TeamPosition: TeamPosition || 'Right',
				EventUID: this.EventUID,
			}));
			return true;
		}
	},
	mounted() {
		this.connectWebSocket();
	},
	beforeUnmount() {
		clearTimeout(this.reconnectTimer);
		this.socket.onclose = null;
		this.socket.close();
	}
};
Vue.createApp(AdminApp).mount('#AdminApp');
