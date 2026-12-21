const alarm = ['Выключена', 'Включена'];
const fields = [
	{key: 'PowerPlay', label: 'Удаления', options: {
		PowerPlayAdd: 'Добавлен удалённый игрок',
		PowerPlayEnd: 'Снято последнее удаление обеих команд'
	}},
	{key: 'period', label: 'Период', max: 99},
	{key: 'min', label: 'Минуты', max: 99},
	{key: 'sec', label: 'Секунды', max: 59},
	{key: 'status', label: 'Таймер', options: ['Остановлен', 'Идёт']},
	{key: 'type', label: 'Режим', options: ['Не задан', 'Игра', 'Перерыв', 'Тайм-аут справа', 'Тайм-аут слева']},
	{key: 'AlarmMain', label: 'Основная сирена', options: alarm},
	{key: 'AlarmTeam', label: 'Командная сирена', options: alarm},
	{key: 'AlarmRef', label: 'Судейская сирена', options: alarm},
	{key: 'AlarmShort', label: 'Сирена броска', options: alarm},
];

// Ответы на команды приходят по тому же каналу, что и обновления матча.
function triggerRequest(request) {
	return new Promise((resolve, reject) => {
		const ws = new WebSocket(WebSocketURL);
		const timeout = setTimeout(() => ws.close(), 8000);
		ws.onopen = () => ws.send(JSON.stringify(request));
		ws.onmessage = ({data}) => {
			const message = JSON.parse(data);
			if (message.dAction === 'ListTriggers') resolve(message);
			else if (message.dAction === 'TriggerError') reject(new Error(message.Message));
			else return;
			ws.close();
		};
		ws.onclose = () => {
			clearTimeout(timeout);
			reject(new Error('Сервер не ответил. Проверьте подключение и нажмите «Обновить».'));
		};
	});
}

Vue.createApp({
	data() {
		return {
			fields, tasks: [], revision: null, selected: null, draft: null,
			initial: '', busy: false, error: '', notice: ''
		};
	},
	computed: {
		dirty() {
			return !!this.draft && JSON.stringify(this.draft) !== this.initial;
		}
	},
	methods: {
		summary(events) {
			return fields.filter(f => f.key in events).map(f => {
				const value = events[f.key];
				return f.label + ' ' + (f.options ? f.options[value].toLowerCase() : value);
			}).join(' · ');
		},
		open(index, task = this.tasks[index]) {
			this.selected = index;
			this.notice = this.error = '';
			const Events = Object.fromEntries(fields.map(f => [f.key, task?.Events[f.key] ?? '']));
			this.draft = {Name: task?.Name ?? '', Enabled: task?.Enabled ?? 0, Action: task?.Action ?? '', Events};
			this.initial = JSON.stringify(this.draft);
		},
		canLeave() {
			return !this.dirty || confirm('Отменить несохранённые изменения?');
		},
		edit(index) {
			if (this.canLeave()) this.open(index);
		},
		copy() {
			const source = this.draft;
			this.open(null);
			this.draft = {...source, Name: source.Name + ' (копия)', Enabled: 0};
		},
		cancel() {
			this.open(this.selected ?? (this.tasks.length ? 0 : null));
		},
		remove() {
			if (!confirm('Удалить задание «' + this.tasks[this.selected].Name + '»?')) return;
			const tasks = this.tasks.filter((_, i) => i !== this.selected);
			this.sync(tasks, this.selected);
		},
		save() {
			const Events = Object.fromEntries(Object.entries(this.draft.Events).filter(([, v]) => v !== ''));
			if (!Object.keys(Events).length) {
				this.error = 'Укажите хотя бы одно условие срабатывания.';
				return;
			}
			const tasks = [...this.tasks];
			const index = this.selected ?? tasks.length;
			tasks[index] = {...this.draft, Events};
			this.sync(tasks, index);
		},
		reload() {
			if (this.canLeave()) this.sync(null, this.selected ?? 0);
		},
		async sync(tasks, index) {
			if (this.busy) return;
			this.busy = true;
			this.error = this.notice = '';
			try {
				const response = await triggerRequest(tasks === null ? {Action: 'GetTriggers'} :
					{Action: 'SaveTriggers', Triggers: tasks, Revision: this.revision});
				this.tasks = response.Triggers;
				this.revision = response.Revision;
				this.open(this.tasks.length ? Math.min(index, this.tasks.length - 1) : null);
				if (tasks !== null) this.notice = 'Сохранено. Планировщик обновлён.';
			} catch (error) {
				this.error = error.message;
			} finally {
				this.busy = false;
			}
		},
		beforeLeave(event) {
			if (this.dirty || this.busy) {
				event.preventDefault();
				event.returnValue = '';
			}
		}
	},
	mounted() {
		window.addEventListener('beforeunload', this.beforeLeave);
		this.reload();
	},
	beforeUnmount() {
		window.removeEventListener('beforeunload', this.beforeLeave);
	}
}).mount('#AdminApp');
