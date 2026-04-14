function seatingArrangement(array) {
	const k = array[0]; // number of desks
	const occupied = array.slice(1); // occupied desks
	const arrangement = [];
	for (let i = 1; i <= k; i++) {
		// rows: pair odd desks with next even desk
		if (i % 2 !== 0) {
			arrangement.push([i, i + 1]);
		}
		// For even desks, pair with next even desk
		if (i % 2 === 0 && i + 2 <= k) {
			arrangement.push([i, i + 2]);
		}
		//columns : pair odd desks with next odd desk
		if (i % 2 !== 0 && i + 2 <= k) {
			arrangement.push([i, i + 2]);
		}
	}

	const result = arrangement.filter(
		(pair) => !pair.some((desk) => occupied.includes(desk)),
	);
	console.log(result);
}

// seatingArrangement([12, 2, 6, 7, 11]);
seatingArrangement([6, 4]);
