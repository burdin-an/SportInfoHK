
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
			TypeSelected: 0,
			TypeList: TypeList,
			PlayerLeft: [],
			PlayerRight: [],
			PlayerLeftName: '',
			PlayerRightName: '',
			ShootoutMode: 3,
			ShootoutRound: 1,
		}
	},
	computed: {
		ShootoutColumnCount() {
			return Math.max(this.ShootoutMode, this.ShootoutRound);
		}
	},
    methods: {
		UpdateShootoutState(Shootout) {
			if (!Shootout || typeof Shootout !== 'object') {
				this.ShootoutMode = 3;
				this.ShootoutRound = 1;
				return;
			}
			const Mode = Number(Shootout['Mode']) === 5 ? 5 : 3;
			const LeftCount = Array.isArray(Shootout['Left']) ? Shootout['Left'].length : 0;
			const RightCount = Array.isArray(Shootout['Right']) ? Shootout['Right'].length : 0;
			this.ShootoutMode = Mode;
			this.ShootoutRound = Math.max(Number(Shootout['Round']) || 1, LeftCount, RightCount, 1);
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
				if (msg.dAction === 'ChangeCurrentEvent') {
					this.ScoreMode = null;
					this.SendData('GetCurrentEvent');
				}
				if (msg.dAction === 'ListCurrentEvent' || msg.dAction === 'ScoreModeChanged') {
					const event = msg.Event || {};
					this.EventUID = event.UID;
					this.ScoreMode = event.ScoreMode;
					this.Score = event.Score || {};
					this.PlayerLeft = event.PlayerLeft || {};
					this.PlayerRight = event.PlayerRight || {};
					for (const team of [this.PlayerLeft, this.PlayerRight]) {
						if (team.Players?.length < 2) team.Players = [];
					}
					this.UpdateShootoutState(event.Shootout);
				}
				if (msg.dAction === 'UpdateScore' && msg.EventDB?.UID === this.EventUID) {
					this.Score = msg.EventDB.Score;
				}
				if (msg.Shootout) this.UpdateShootoutState(msg.Shootout);
			};
			ws.onclose = () => {
				this.connected = false;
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
