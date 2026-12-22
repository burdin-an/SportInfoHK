'use strict';

// Один независимый переход на титр. Следующая команда заменяет ожидающую.
class BoardAnimationManager {
	constructor(onStateChange = () => {}) {
		this.boards = new Map();
		this.onStateChange = onStateChange;
	}

	state(name) {
		return this.boards.get(name)?.state ?? 'CLOSED';
	}

	show(name, render) {
		const current = this.boards.get(name);
		if (current) {
			current.desiredState = 'OPEN';
			if (current.state === 'CLOSING') current.render = render;
			return;
		}
		const element = render();
		if (!element) return;
		const board = {name, element, desiredState: 'OPEN'};
		this.boards.set(name, board);
		this.transition(board, 'In');
	}

	hide(name) {
		const board = this.boards.get(name);
		if (!board) return;
		board.desiredState = 'CLOSED';
		board.render = null;
		if (board.state === 'OPEN') this.transition(board, 'Out');
	}

	// Повторная команда с новыми данными может заменить текущий титр сразу.
	replace(name, render) {
		const board = this.boards.get(name);
		if (board) this.remove(board);
		this.show(name, render);
	}

	clear() {
		for (const board of [...this.boards.values()]) this.remove(board);
	}

	remove(board) {
		board.cleanup?.();
		board.element.remove();
		this.boards.delete(board.name);
		this.onStateChange(board.name, 'CLOSED');
	}

	transition(board, direction) {
		const {name, element} = board;
		const entering = direction === 'In';
		board.state = entering ? 'OPENING' : 'CLOSING';
		this.onStateChange(name, board.state);
		element.classList.toggle('cl_boardStaticAnimation', location.hash === '#static_animation');
		element.classList.remove(entering ? 'cl_boardOut' : 'cl_boardIn');
		element.classList.add('cl_board' + direction);

		// Снимок только конечных анимаций перехода. Независимые эффекты и
		// анимации, запущенные обновлением счёта позже, не удерживают титр.
		const animations = element.getAnimations({subtree: true}).filter(animation =>
			animation.animationName && !animation.effect.target?.closest('[data-board-effect]') &&
			Number.isFinite(animation.effect.getComputedTiming().endTime)
		);
		const marker = name + 'AnimLast' + direction;
		let timeout;
		let active = true;
		const cleanup = () => {
			active = false;
			board.cleanup = null;
			clearTimeout(timeout);
			element.removeEventListener('animationend', onEnd);
			element.removeEventListener('animationcancel', onEnd);
		};
		const finish = () => {
			if (!active) return;
			cleanup();
			if (!entering || !element.isConnected) {
				this.remove(board);
				if (board.desiredState === 'OPEN' && board.render) this.show(name, board.render);
				return;
			}
			board.state = 'OPEN';
			this.onStateChange(name, board.state);
			if (board.desiredState === 'CLOSED') this.transition(board, 'Out');
		};
		const onEnd = event => {
			if (event.animationName !== marker && event.type !== 'animationcancel') return;
			// Одно имя может использоваться на нескольких слоях с разной задержкой.
			if (animations.every(a => a.playState === 'finished' || a.playState === 'idle')) finish();
		};
		board.cleanup = cleanup;
		if (!animations.length) return finish();
		element.addEventListener('animationend', onEnd);
		element.addEventListener('animationcancel', onEnd);
		const duration = Math.max(...animations.map(a => a.effect.getComputedTiming().endTime));
		// Резерв при отсутствии маркера, отмене анимации или потере события.
		timeout = setTimeout(finish, duration + 250);
		const hasMarker = animations.some(a => a.animationName === marker);
		Promise.allSettled(animations.map(a => a.finished)).then(() => {
			if (!active) return;
			if (!hasMarker) return finish();
			// Даём браузеру доставить animationend в текущем кадре.
			clearTimeout(timeout);
			timeout = setTimeout(finish, 32);
		});
	}
}
