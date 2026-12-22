<?php

// Left / Right сохраняют исходные номера. В результат идёт только непрерывная
// последовательность до решающего броска, в эфир передаём длины зачтённых рядов.
function RecalculateShootout(array &$series): void {
	$mode = $series['Mode'] = (int)($series['Mode'] ?? 3) === 5 ? 5 : 3;
	$series['First'] = ($series['First'] ?? null) === 'Right' ? 'Right' : 'Left';
	$series['Left'] ??= [];
	$series['Right'] ??= [];
	// Доигрываем начатую по прежнему порядку пару без потери броска.
	$left = count($series['Left']);
	$right = count($series['Right']);
	$last = max($left, $right);
	$startedBy = $left > $right ? 'Left' : 'Right';
	$legacyPair = 0;
	if (abs($left - $right) === 1 && $startedBy !== $series['First']) {
		if (!isset($series['CurrentPair']) && $last <= $mode) {
			$series['First'] = $startedBy;
		} elseif ($last > $mode && (!isset($series['CurrentPair']) ||
			($series['CurrentPair'] === $last && ($series['PairFirst'] ?? null) === $startedBy))) {
			$legacyPair = $last;
		}
	}
	unset($series['ExtraFirst']);
	$score = $taken = ['Left' => 0, 'Right' => 0];
	$winner = null;
	$next = null;
	$total = 0;
	foreach (['Left', 'Right'] as $side) {
		$total += count(array_filter($series[$side], static fn($v) => $v !== null));
	}

	$review = false;
	for ($pair = 1; ; $pair++) {
		$first = $pair === $legacyPair ? $startedBy : $series['First'];
		foreach ([$first, $first === 'Left' ? 'Right' : 'Left'] as $side) {
			$shot = $series[$side][$pair - 1] ?? null;
			if ($shot === null) {
				$next = $side;
				break 2;
			}
			if (array_sum($taken) >= ($series['HoldAfter'] ?? PHP_INT_MAX)) {
				$review = true;
				break 2;
			}
			$taken[$side]++;
			if ((string)$shot === '1') $score[$side]++;
			if ($pair <= $mode) {
				foreach (['Left' => 'Right', 'Right' => 'Left'] as $team => $other) {
					if ($score[$team] > $score[$other] + $mode - $taken[$other]) {
						$winner = $team;
						break;
					}
				}
			} elseif ($side !== $first && $score['Left'] !== $score['Right']) {
				$winner = $score['Left'] > $score['Right'] ? 'Left' : 'Right';
			}
			if ($winner !== null) break 2;
		}
	}
	$round = max(1, $taken['Left'], $taken['Right']);
	$series['Result'] = $score;
	$series['Taken'] = $taken;
	$series['Round'] = $round;
	$series['isPrimary'] = $round <= $mode;
	$series['Winner'] = $winner;
	$series['Finished'] = $winner === null ? 0 : ($round <= $mode ? 1 : 4);
	$series['CurrentPair'] = $pair;
	$series['PairFirst'] = $first;
	$series['NextSide'] = $next;
	$series['NextRound'] = max($mode, $pair);
	$series['Excluded'] = $total - array_sum($taken);
	$series['NeedsReview'] = $review;
	if (!$series['Excluded']) unset($series['HoldAfter']);
	elseif ($winner) $series['HoldAfter'] = array_sum($taken);
}

function ApplyShootoutCommand(array &$series, string $action, $side, $value): ?string {
	RecalculateShootout($series);
	if ($action === 'SetShootoutMode') {
		if (!in_array($value, [3, 5, '3', '5'], true)) return 'Выберите серию из 3 или 5 бросков.';
		$series['Mode'] = (int)$value;
	} elseif ($action === 'SetShootoutFirst') {
		if (!in_array($side, ['Left', 'Right'], true) || !in_array($value, [null, false, 'primary'], true)) {
			return 'Выберите команду, которая начинает серию.';
		}
		if ($series['First'] !== $side && ($series['Left'] || $series['Right'])) {
			return 'Первая команда выбирается до начала серии.';
		}
		$series['First'] = $side;
	} elseif ($action === 'ResumeShootout') {
		if (!$series['NeedsReview']) return 'Нет попыток для возврата.';
		unset($series['HoldAfter']);
	} elseif ($action === 'ShowBoardShootoutUpdate') {
		if (!in_array($side, ['Left', 'Right'], true) || !is_string($value)
			|| !preg_match('/^([1-9][0-9]*)-([012])$/D', $value, $parts)) {
			return 'Проверьте команду и номер броска.';
		}
		$index = (int)$parts[1] - 1;
		$shots = $series[$side];
		if (!isset($shots[$index])) {
			if ($series['Finished']) return 'Серия завершена. Можно исправить сыгранные попытки.';
			if ($parts[2] === '0' || $index !== $series['CurrentPair'] - 1 || $side !== $series['NextSide']) {
				return 'Проверьте номер пары и очерёдность броска.';
			}
		}
		$shots[$index] = match ($parts[2]) {
			'1' => 1, '2' => 0, '0' => null
		};
		while ($shots && end($shots) === null) array_pop($shots);
		$series[$side] = $shots;
	}
	RecalculateShootout($series);
	return null;
}
