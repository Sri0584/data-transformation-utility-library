function mergeSort(arr1, arr2) {
	let merged = [...arr1, ...arr2];
	const n = merged.length;
	for (let i = 0; i < n; i++) {
		for (let j = 0; j < n - i - 1; j++) {
			if (merged[j] > merged[j + 1]) {
				[merged[j + 1], merged[j]] = [merged[j], merged[j + 1]];
			}
		}
	}

	return merged;
}
const array = [
	{ name: "John" },
	{ name: "kay" },
	{ name: "kay" },
	{ name: "jill" },
	{ name: "pam" },
];
const removeDuplicates = (arr) => {
	let uniqueArray = [];
	for (let item of arr) {
		const un = arr.filter((fl) => fl.name === item.name);
		if (un.length === 1) uniqueArray.push(item);
	}
	return JSON.stringify(uniqueArray);
};
console.log(removeDuplicates(array));

console.log(mergeSort([5, 1, 2], [6, 8, 7]));
// function secondLargest(arr) {
// 	let lar = arr[0];
// 	let sLar = arr[0];
// 	for (let i = 0; i < arr.length; i++) {
// 		if (lar < arr[i]) {
// 			sLar = lar;
// 			lar = arr[i];
// 		} else if (sLar < arr[i]) {
// 			sLar = arr[i];
// 		}
// 	}
// 	return sLar;
// }
function secondLargest(arr) {
	const arr1 = [...new Set(arr)];
	arr1.sort((a, b) => b - a);
	return arr1[1];
}
console.log(secondLargest([3, 5, 2, 4, 9, 8, 0, 1, 11]));
let arr = [];
for (var i = 0; i < 3; i++) {
	arr.push(() => console.log(i));
}
arr.forEach((fn) => fn());
// console.log(arr);

const clk = document.querySelector(".clock");
function startClock() {
	function tick() {
		const now = new Date();
		const time = now.toLocaleTimeString();
		clk.textContent = time;
		requestAnimationFrame(tick);
	}
	requestAnimationFrame(tick);
}

startClock();

function getObjectEntries(obj) {
	return Object.keys(obj).map((item) => [item, obj[item]]);
}
const person = { name: "john", age: 20 };
console.log(getObjectEntries(person));

const array1 = ["item 6", "item 2", "item 7", "item 1", "item 5"];
const sorted = array1.sort((a, b) => {
	return +a.slice(-1) - +b.slice(-1);
});
console.log(sorted);

const array2 = [
	"item 6001",
	"item 299",
	"item 3421",
	"item 987612",
	"item 0976",
];
const reg = /item\s(\d+)/;
const sorted1 = array2.sort((a, b) => {
	const numA = +a.match(reg)[1];

	const numB = +b.match(reg)[1];
	console.log(numA, numB);
	return numA - numB;
});
console.log(sorted1);
