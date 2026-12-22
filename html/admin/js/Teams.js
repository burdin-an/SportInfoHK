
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
	mixins: [LeagueFilter],
	computed: {
		leagueRows() { return this.TeamsList; },
		teamPlaceholder() {
			return Object.keys(this.filteredRows).length ? 'Выберите команду' : 'Нет команд';
		},
		teamVisible() {
			return !!this.filteredRows[this.TeamSelected] && this.Team.Key === this.TeamSelected;
		},
		teamLeagues() {
			return teamLeagueOptions(this.TeamsList);
		}
	},
	data() {
		return {
			jsonData: {},
			connected: 0,
			Players: {},
			PhotoPlayers:[],
			LogoTeams:[],
			statusTrueValue: 1,
			statusFalseValue: 0,
			status: [
                { id: 0, value: 'Вкл' },
                { id: 1, value: 'Откл' }
            ],
			start5: [
                { id: 0, value: 'Вкл' },
                { id: 1, value: 'Откл' }
            ],
			role: [
                { id: 'FF', value: 'Нападающий', position: ['FF','LF','RF','CF'] },
                { id: 'DD', value: 'Защитник', position: ['DD','LD','RD'] },
				{ id: 'GT', value: 'Вратарь', position: ['GT'] }
            ],
			position: [
                { id: 'LF', value: 'Левый нападающий' },
                { id: 'RF', value: 'Правый нападающий' },
				{ id: 'CF', value: 'Центральный нападающий' },
				{ id: 'GT', value: 'Вратарь' },
				{ id: 'FF', value: 'Нападающий' },
				{ id: 'DD', value: 'Защитник' },
				{ id: 'LD', value: 'Левый защитник' },
                { id: 'RD', value: 'Правый защитник' }
            ],
			TeamSelected: 0,
			TeamsList: {},
			Team: {},
		}
	},
    methods: {
		saveTeamList() {
			if (!this.teamVisible) return;
			if (this.leagueFilter !== null && this.leagueFilter !== (this.Team.GameLeague || '').trim()) {
				this.leagueFilter = null;
			}
			this.SendOrGetData('SaveTeamList', {'Value': {
				'Key': this.TeamSelected,
				'Team': this.Team
			}});
		},
		deleteTeamList() {
			if (!this.teamVisible) return;
			this.SendOrGetData('DeleteTeamList', {'Value': this.TeamSelected});
			this.TeamSelected = 0;
		},
		createTeamList() {
			this.SendOrGetData('CreateTeamList', { Value: { GameLeague: this.leagueFilter } });
		},
		getTeam(TeamUID) {
			if (this.TeamSelected != 0) {
				this.SendOrGetData('GetTeam', {'Value': TeamUID});
			}
		},
		removeRow (index) {
			console.log(this.Team.Players);
			//delete this.Team.Players[index];
			this.Team.Players.splice(index, 1);
			console.log(this.Team.Players);
        },
		removeRowOfficials (index) {
			console.log(this.Team.Officials);
			this.Team.Officials.splice(index, 1);
			console.log(this.Team.Officials);
        },
        addRow (index) {
			console.log(this.Team.Players);
			let keys = Object.keys(this.Team.Players);
			let NewUIDPlayer;
			if (keys.length > 0) {
				NewUIDPlayer = parseInt(keys[keys.length-1], 10)+1;
			}
			else {
				NewUIDPlayer = 0;
			}
			this.Team.Players[NewUIDPlayer] = {
				"Key": NewUIDPlayer,
				"Enable": 1,
				"Start5": 0,
				"ShortName": "",
				"FullName": "",
				"Role": "",
				"Photo": "PHOTO_DEFAULT",
				"Position": ""
			};
        },
		addRowOfficials (index) {
			console.log(this.Team.Officials);
			let keys = Object.keys(this.Team.Officials);
			let NewUIDPlayer;
			if (keys.length > 0) {
				NewUIDPlayer = parseInt(keys[keys.length-1], 10)+1;
			}
			else {
				NewUIDPlayer = 0;
			}
			this.Team.Officials[NewUIDPlayer] = {
				"Key": NewUIDPlayer,
				"Enable": 1,
				"Start5": 0,
				"ShortName": "",
				"FullName": "",
				"Role": "",
				"Photo": "PHOTO_DEFAULT",
				"Position": ""
			};
        },
		inputPlayerNumber(index_old,index_new) {
			this.Team.Players[index_old]["Key"] = index_new;
			if (index_old !== index_new) {
				Object.defineProperty(this.Team.Players, index_new, Object.getOwnPropertyDescriptor(this.Team.Players, index_old));
				delete this.Team.Players[index_old];
			}
		},
		inputFullName(index,FullName) {
			this.Team.Players[index]["FullName"] = FullName;
			let names = FullName.split(' '), 
				initials = names[1].substring(0, 1).toUpperCase() + ".";
			
			if (names.length > 2) {
				initials += names[2].substring(0, 1).toUpperCase() + ".";
			}
			this.Team.Players[index]["ShortName"] = names[0] + " " + initials;
		},
		SendOrGetData(Action,JsonDataOut=false) {
			var data = this;
			let ws;
			ws = new WebSocket(WebSocketURL);
			ws.onopen = function() {
				console.log('WebSocket connected');
				data.connected=1;
				var msg = {
					"Action": Action
				};
				if (JsonDataOut) {
					ws.send(JSON.stringify(Object.assign({},msg, JsonDataOut)));
				}
				else {
					ws.send(JSON.stringify(msg));
				}
			};
			ws.onmessage = function(evt) {
				JSONData = JSON.parse(evt.data);
				if (JSONData['dAction'] == "ListTeams") {

					// Команды
					data.TeamsList = JSONData.ListTeams;
				}
				else if (JSONData['dAction'] == "TeamInfo") {
					if (JSONData.Team?.Key !== data.TeamSelected) {
						ws.close();
						return;
					}
					// Фотографии игроков
					data.PhotoPlayers = JSONData.PhotoPlayers;
					// Логотипы команд
					data.LogoTeams = JSONData.LogoTeams;
					// Команда
					data.Team = JSONData.Team;
					if (!data.Team.Officials) {
						data.Team.Officials = [];
					}
				}
				ws.close();
			};
			ws.onerror = function(err) {
				console.error('Socket encountered error: ', err.message, 'Closing socket');
				ws.close();
			};
			ws.onclose = function(err) {
				console.info('Closing socket');
			};
		}
	},
	mounted() {
		this.SendOrGetData("GetTeamsList");
	}
};
Vue.createApp(AdminApp).mount('#AdminApp');
