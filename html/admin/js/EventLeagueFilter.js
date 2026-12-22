const leagueGlossary = Object.freeze({
	'МХЛ': 'Молодёжная хоккейная лига',
	'ВХЛ': 'Всероссийская хоккейная лига',
	'КХЛ': 'Континентальная хоккейная лига',
	'ЖХЛ': 'Женская хоккейная лига',
	'НМХЛ': 'Национальная молодёжная хоккейная лига',
	'ЮХЛ': 'Юниорская хоккейная лига',
	'ФХР': 'Федерация хоккея России',
	'Ночная лига': 'Ночная хоккейная лига',
	'ИИХФ': 'Международная федерация хоккея на льду (IIHF)',
	'СХК': 'Следж-хоккейный клуб'
});

function teamLeagueOptions(teams) {
	const leagues = new Set(Object.keys(leagueGlossary));
	for (const team of Object.values(teams || {})) {
		const league = (team.GameLeague || '').trim();
		if (league) leagues.add(league);
	}
	return [...leagues];
}

const LeagueFilter = {
	data() {
		return { leagueFilter: null };
	},
	computed: {
		leagueOptions() {
			const leagues = Object.values(this.leagueRows).map(row => (row.GameLeague || '').trim());
			return [...new Set(leagues.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru'));
		},
		filteredRows() {
			return Object.fromEntries(Object.entries(this.leagueRows).filter(([key, row]) =>
				key !== '0' && (this.leagueFilter === null || (row.GameLeague || '').trim() === this.leagueFilter)
			));
		}
	},
	watch: {
		leagueOptions(leagues) {
			if (this.leagueFilter && !leagues.includes(this.leagueFilter)) this.leagueFilter = null;
		}
	}
};

const EventLeagueFilter = {
	mixins: [LeagueFilter],
	computed: {
		leagueRows() { return this.EventsList; },
		filteredEvents() { return this.filteredRows; },
		eventPlaceholder() {
			return Object.keys(this.filteredEvents).length ? 'Выберите мероприятие' : 'Нет мероприятий';
		}
	}
};
