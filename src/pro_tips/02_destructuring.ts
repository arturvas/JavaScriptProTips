interface Animal {
	name: string;
	legs: number;
	shell: boolean;
	type: string;
	meal: number;
	diet: string;
}

type AnimalFeed = Pick<Animal, "name" | "meal" | "diet">;
// ignore meus tipos aqui, só usei pra praticar

// fazer o codigo ser o mais conciso possivel
const turtle: Animal = {
	name: "Bob 🐢",
	legs: 4,
	shell: true,
	type: "amphibious",
	meal: 10,
	diet: "berries",
};

// codigo ruim - repete animal muitas vezes
function feed(animal: AnimalFeed): string {
	return `Feed ${animal.name} ${animal.meal} kilos of ${animal.diet}`;
}

// codigo bom
function feeed({ name, meal, diet }: AnimalFeed): string {
	return `Feed ${name} ${meal} kilos of ${diet}`;
}
