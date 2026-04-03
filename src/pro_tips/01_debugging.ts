const foo = { name: "tom", age: 30, nervous: false };
const bar = { name: "dick", age: 40, nervous: false };
const baz = { name: "harry", age: 50, nervous: true };

// jeito ruim

// console.log(foo);
// console.log(bar);
// console.log(baz);

// jeito bom
// Computed Property Names

// da pra usar CSS
console.log("%c Meus amigos", "color: blue; font-weight: bold");

// log todos os objetos de uma so vez
console.log({ foo, bar, baz });

// Console.table(...) quando tiver um array de objetos
console.table([foo, bar, baz]);

// essa é pra quando se quer medir a performance de um algoritmo

// obs: console.time tem que ter o exata mesma string
console.time("looper");
let x: number = 1;
let sum1: number = 0;
while (x < 1000000) {
	sum1 += x;
	x++;
}
console.timeEnd("looper");

// outra opcao pra ter mais precisao:
const start: number = performance.now();
let i: number = 1;
let sum: number = 0;
while (i < 1000000) {
	sum += i;
	i++;
}
const end: number = performance.now();

console.log("performance:", end - start, "ms");

// stack trace logs , quando precisamos saber de onde o console-log veio

const deleteMe = () => console.trace("bye bye database");

deleteMe();
deleteMe();
