const firstName = "Артём";
const lastName = "Золотарев";
const isStudent = true;

const age = 23;
let currentYear;
currentYear = 2026;
const birthYear = currentYear - age;

console.log(
	"Меня зовут " +
		firstName +
		" " +
		lastName +
		", мне " +
		age +
		" года. Я ученик курса: " +
		isStudent,
);

console.log(
	`Меня зовут ` +
		firstName +
		` ` +
		lastName +
		`, мне ` +
		age +
		` года. Я ученик курса: ` +
		isStudent,
);

console.log("Не понял, зачем здесь нужны были обратные кавычки");

let result = 123456789 + "falsetrue";

console.log(result);
