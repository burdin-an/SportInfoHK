<?php
require_once __DIR__ . '/../SportInfoHK/Shootout.php';

function checkSeries(bool $ok, string $message): void {
	if (!$ok) throw new RuntimeException($message);
}

function shot(array &$series, string $side, string $value): void {
	$error = ApplyShootoutCommand($series, 'ShowBoardShootoutUpdate', $side, $value);
	checkSeries($error === null, "$side $value: $error");
}

foreach ([3, 5] as $mode) {
	$old = ['Mode' => $mode, 'Left' => [], 'Right' => [1]];
	RecalculateShootout($old);
	checkSeries($old['Result']['Right'] === 1 && $old['NextSide'] === 'Left', 'Legacy partial pair');
	$old = ['Mode' => $mode, 'Left' => array_fill(0, $mode + 1, 0), 'Right' => array_fill(0, $mode, 0)];
	RecalculateShootout($old);
	checkSeries($old['Round'] === $mode + 1 && $old['NextSide'] === 'Right', 'Legacy partial extra pair');
	$old = ['Mode' => $mode, 'First' => 'Left', 'PairFirst' => 'Right', 'CurrentPair' => $mode + 1,
		'Left' => array_fill(0, $mode, 0), 'Right' => array_fill(0, $mode + 1, 0)];
	RecalculateShootout($old);
	checkSeries($old['NextSide'] === 'Left' && $old['Taken']['Right'] === $mode + 1, 'Keep existing shot');
	shot($old, 'Left', ($mode + 1).'-2');
	checkSeries($old['NextSide'] === 'Left' && $old['CurrentPair'] === $mode + 2, 'Resume fixed order');
	$s = ['Mode' => $mode, 'Left' => [1, 0], 'Right' => [1, 0]];
	ApplyShootoutCommand($s, 'SetShootoutMode', null, $mode === 3 ? 5 : 3);
	checkSeries($s['Left'] === [1, 0] && $s['CurrentPair'] === 3 && $s['NextSide'] === 'Left', 'Switch mode');
	$s = ['Left' => [], 'Right' => []];
	ApplyShootoutCommand($s, 'SetShootoutMode', null, $mode);
	checkSeries($s['Mode'] === $mode && !$s['Finished'] && !$s['Winner'], 'Empty series');
	for ($i = 1; $i <= $mode + 1; $i++) {
		$code = $i === 2 ? 2 : 1;
		$first = 'Left';
		$second = $first === 'Left' ? 'Right' : 'Left';
		checkSeries($s['CurrentPair'] === $i && $s['NextSide'] === $first, 'First side');
		shot($s, $first, "$i-$code");
		checkSeries(!$s['Finished'] && $s['NextSide'] === $second, 'Wait for second shot');
		shot($s, $second, "$i-$code");
		checkSeries(!$s['Finished'] && $s['NextRound'] === max($mode, $i + 1), 'Tied pair');
	}
	shot($s, 'Left', "$i-2");
	checkSeries(!$s['Finished'], 'Left still shoots first');
	shot($s, 'Right', "$i-1");
	checkSeries($s['Round'] === $i && $s['Winner'] === 'Right' && $s['Finished'] === 4, 'Extra rounds');
	checkSeries($s['Result'] === ['Left' => $mode, 'Right' => $mode + 1], 'Cumulative score');
	shot($s, 'Left', "$i-0");
	checkSeries(!$s['Winner'] && !$s['Finished'], 'Undo winner');
	shot($s, 'Left', "$i-1");
	checkSeries($s['NextRound'] === $i + 1, 'Correction to a tie');
	shot($s, 'Left', '2-0');
	checkSeries($s['Left'][1] === null && $s['Left'][2] === 1, 'Stable indices');
	checkSeries(ApplyShootoutCommand($s, 'ShowBoardShootoutUpdate', 'Left', '999-1') !== null, 'Invalid number');
	checkSeries(ApplyShootoutCommand($s, 'SetShootoutMode', null, 4) !== null, 'Invalid mode');

	$s = ['Mode' => $mode, 'Left' => [], 'Right' => []];
	for ($n = 1; $n <= intdiv($mode, 2) + 1; $n++) {
		shot($s, 'Left', "$n-1");
		checkSeries(!$s['Winner'], 'Opponent can still tie');
		shot($s, 'Right', "$n-2");
	}
	checkSeries($s['Winner'] === 'Left' && $s['Finished'] === 1, 'Early win');
	checkSeries(ApplyShootoutCommand($s, 'ShowBoardShootoutUpdate', 'Left', ($n).'-1') !== null, 'No new shots after win');
	foreach (['Left', 'Right'] as $first) {
		$other = $first === 'Left' ? 'Right' : 'Left';
		// При ничьей перед последней парой первая результативная попытка
		// ещё оставляет сопернику возможность сравнять счёт.
		$misses = array_fill(0, $mode - 1, 0);
		$s = ['Mode' => $mode, 'First' => $first, 'Left' => $misses, 'Right' => $misses];
		shot($s, $first, "$mode-1");
		checkSeries(!$s['Winner'] && $s['NextSide'] === $other, 'Wait for last reply');
		shot($s, $other, "$mode-2");
		checkSeries($s['Winner'] === $first && $s['Finished'] === 1 && $s['NextSide'] === null, 'Main winner');
		shot($s, $other, "$mode-1");
		checkSeries(!$s['Winner'] && !$s['Finished'] && $s['CurrentPair'] === $mode + 1, 'Correct last reply');
		$s = ['Mode' => $mode];
		checkSeries(ApplyShootoutCommand($s, 'SetShootoutFirst', $first, false) === null, 'Select starter');
		checkSeries(ApplyShootoutCommand($s, 'ShowBoardShootoutUpdate', $first, '2-1') !== null, 'No gaps');
		checkSeries(ApplyShootoutCommand($s, 'ShowBoardShootoutUpdate', $other, '1-1') !== null, 'Order');
		for ($round = 1; $round <= $mode; $round++) {
			shot($s, $first, "$round-2");
			shot($s, $other, "$round-2");
		}
		checkSeries($s['Round'] === $mode && $s['NextSide'] === $first, 'Same starter in extra pairs');
		checkSeries(ApplyShootoutCommand($s, 'SetShootoutFirst', $other, null) !== null, 'Starter locked');
		checkSeries(ApplyShootoutCommand($s, 'SetShootoutFirst', $other, 'extra') !== null, 'No separate extra starter');
		for (; $round <= 16; $round++) {
			checkSeries($s['NextSide'] === $first, 'Same starter until victory');
			shot($s, $first, "$round-1");
			checkSeries(!$s['Winner'] && $s['Round'] === $round, 'Incomplete pair');
			shot($s, $other, "$round-1");
		}
		shot($s, $first, '1-1');
		checkSeries($s['Round'] === $mode && $s['Finished'] === 1 && $s['Winner'] === $first
			&& $s['Result'][$first] === 1 && $s['Excluded'] === 2 * (16 - $mode), 'Earlier decision');
		shot($s, $first, '1-2');
		checkSeries($s['NeedsReview'] && !$s['Winner'] && $s['Round'] === $mode, 'Review excluded attempts');
		checkSeries(ApplyShootoutCommand($s, 'ResumeShootout', null, null) === null
			&& $s['Round'] === 16 && !$s['Excluded'], 'Restore history');
		shot($s, $other, '2-0');
		checkSeries($s['CurrentPair'] === 2 && $s['NextSide'] === $other && !$s['Winner'], 'Undo earlier shot');
		shot($s, $other, '2-2');
		checkSeries($s['CurrentPair'] === 17 && $s['NextSide'] === $first, 'Restored sequence');
	}
	echo "Mode $mode OK\n";
}
