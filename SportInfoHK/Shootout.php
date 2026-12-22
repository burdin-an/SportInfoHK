<?php

// Индекс равен номеру попытки минус один. При исправлении не сдвигаем следующие броски.
function RecalculateShootout(array &$series): void {
	$mode = $series['Mode'] = (int)($series['Mode'] ?? 3) === 5 ? 5 : 3;
	$round = 1;
	$score = $taken = [];
	foreach (['Left', 'Right'] as $side) {
		$shots = $series[$side] ?? [];
		$round = max($round, count($shots));
		$taken[$side] = count(array_filter($shots, static fn($shot) => $shot !== null));
		$score[$side] = count(array_filter($shots, static fn($shot) => (string)$shot === '1'));
	}
	$series['Result'] = $score;
	$series['Round'] = $round;
	$series['isPrimary'] = $round <= $mode;
	$series['Winner'] = null;
	$complete = $taken['Left'] === $round && $taken['Right'] === $round;
	if ($round <= $mode) {
		foreach (['Left' => 'Right', 'Right' => 'Left'] as $side => $other) {
			if ($score[$side] > $score[$other] + ($mode - $taken[$other])) {
				$series['Winner'] = $side;
			}
		}
	} elseif ($complete && $score['Left'] !== $score['Right']) {
		$series['Winner'] = $score['Left'] > $score['Right'] ? 'Left' : 'Right';
	}
	$series['Finished'] = $series['Winner'] === null ? 0 : ($round <= $mode ? 1 : 4);
	// На экране остаётся сыгранный раунд, на пульте появляется следующая пара.
	$series['NextRound'] = max($mode, $round + ($complete && !$series['Finished'] ? 1 : 0));
}

function ApplyShootoutCommand(array &$series, string $action, $side, $value): ?string {
	RecalculateShootout($series);
	if ($action === 'SetShootoutMode') {
		if (!in_array($value, [3, 5, '3', '5'], true)) return 'Выберите серию из 3 или 5 бросков.';
		$series['Mode'] = (int)$value;
	} elseif ($action === 'ShowBoardShootoutUpdate') {
		if (!in_array($side, ['Left', 'Right'], true) || !is_string($value)
			|| !preg_match('/^([1-9][0-9]*)-([012])$/D', $value, $parts)
			|| (int)$parts[1] > $series['NextRound']) {
			return 'Проверьте команду и номер броска.';
		}
		$index = (int)$parts[1] - 1;
		$shots = $series[$side] ?? [];
		$shots = array_pad($shots, $index + 1, null);
		$shots[$index] = match ($parts[2]) {
			'1' => 1, '2' => 0, '0' => null
		};
		while ($shots && end($shots) === null) array_pop($shots);
		$series[$side] = $shots;
	}
	RecalculateShootout($series);
	return null;
}
