console.log("rodando");

console.time("looper");

let i: number = 1;

while (i < 1000000) {
	i++;
}

console.timeEnd("looper");
