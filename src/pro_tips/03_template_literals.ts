interface Horse {
	name: string;
	size: string;
	skills: string[];
	age: number;
}

const horse: Horse = {
	name: "Topher 🐴",
	size: "big",
	skills: ["jousting", "racing"],
	age: 7,
};

// codigo String ruim

let bio1 = horse.name + " is a " + horse.size + " horse skills " + horse.skills;

// bom exemplo de codigo string

const { name, size, skills } = horse;

let bio2 = `${name} is a ${size} skilled in ${skills.join(" & ")}`;
console.log(bio1);
console.log(bio2);

// Exemplo avancado de Tag

function horseAge(str, age) {
	const ageStr = age > 5 ? "old" : "young";
	return `${str[0]} ${ageStr} at ${age} years`;
}

const bio3 = horseAge`This horse is ${horse.age}`;

