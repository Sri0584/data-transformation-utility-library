function Person(name) {
	this.name = name;
	setTimeout(() => {
		// Arrow function does not have its own 'this', it uses 'this' from the enclosing context (Person function), if a regular
		// function was used here, 'this' would refer to the global object (window in browsers) and 'this.name' would be undefined.
		console.log(this.name);
	}, 100);
}
new Person("Bob");

const obj = {
	a: 1,
	foo: function () {
		return this.a;
	},
};
console.log(obj.foo.call({ a: 2 }));

const obj1 = {
	a: 1,
	foo: function () {
		return this.a;
	},
};
const bound = obj1.foo.bind(obj1);
console.log(bound());

setTimeout(() => console.log("A"), 0);
Promise.resolve().then(() => console.log("B"));
console.log("C");
//C,B,A
async function foo() {
	return "bar";
}
console.log(foo()); //Promise { 'bar' }
foo().then((result) => console.log(result)); //bar

async function test() {
	console.log(1);
	await Promise.resolve();
	console.log(2);
}
test();
console.log(3);
//1,3,2
// ⚠️ BUT — if finally throws or returns a rejected promise, it overrides
Promise.resolve("bar")
	.finally(() => Promise.reject("oops")) // this DOES override
	.catch((err) => console.log(err)); // 'oops'

function A() {}
A.prototype.x = 10;
const a = new A();
console.log(a.x); //10
A.prototype.x = 20;
a.x = 30;
console.log(a.x); //30
Array.prototype.myMap = function (cb) {
	const result = [];
	for (let i = 0; i < this.length; i++) {
		result.push(cb(this[i], i, this));
	}
	return result;
};
const arr = [1, 2, 3];
const mapped = arr.myMap((x) => x * 2);
console.log(mapped); //[2,4,6]