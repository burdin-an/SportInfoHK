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
	$s = ['Left' => [], 'Right' => []];
	ApplyShootoutCommand($s, 'SetShootoutMode', null, $mode);
	checkSeries($s['Mode'] === $mode && !$s['Finished'] && !$s['Winner'], 'Empty series');
	for ($i = 1; $i <= $mode + 1; $i++) {
		$code = $i === 2 ? 2 : 1;
		shot($s, 'Left', "$i-$code");
		checkSeries(!$s['Finished'], 'Wait for second shot');
		shot($s, 'Right', "$i-$code");
		checkSeries(!$s['Finished'] && $s['NextRound'] === max($mode, $i + 1), 'Tied pair');
	}
	shot($s, 'Right', "$i-1");
	checkSeries(!$s['Finished'], 'Right shoots first');
	shot($s, 'Left', "$i-2");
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
	echo "Mode $mode OK\n";
}
