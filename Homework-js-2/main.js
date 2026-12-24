alert(`Задача 1`);
const number = +prompt("Введите число для проверки на чётность", "");
if (Number.isNaN(number)) {
	alert(`Вы ввели не число`);
} else if (number % 2 === 0) {
	alert(`Ваше число ${number} чётное`);
} else {
	alert(`Ваше число ${number} не чётное`);
}

alert(`Задача 2`);
const age = +prompt("Введите ваш возраст для получения скидки", "");
let discount =
	age < 18
		? 10
		: age >= 18 && age <= 65
			? 20
			: age > 65 && age <= 110
				? 30
				: NaN;
if (Number.isNaN(discount) || discount <= 0) {
	alert("Невозможный возраст, скидка не предусмотрена");
} else {
	alert(`Ваша скидка ${discount}%`);
}

alert(`Задача 2 со звездочкой`);
const ageStar = +prompt("Введите ваш возраст для получения скидки", "");
let discountStar;
switch (true) {
	case Number.isNaN(ageStar) || ageStar <= 0 || ageStar > 110:
		discountStar = NaN;
		break;
	case ageStar < 18:
		discountStar = 10;
		break;
	case ageStar <= 65:
		discountStar = 20;
		break;
	case ageStar <= 110:
		discountStar = 30;
		break;
}
if (Number.isNaN(discountStar) || discountStar <= 0) {
	alert("Невозможный возраст, скидка не предусмотрена");
} else {
	alert(`Ваша скидка ${discountStar}%`);
}

alert(`Задача 3`);
const userName = prompt("Введите ваш никнейм", "");
const password = prompt("Введите ваш пароль", "");
if ((userName === "admin" || userName === "user") && password === "12345") {
	alert("Доступ разрешен");
} else {
	alert("Доступ запрещен");
}

alert(`Задача 4`);
const weight = +prompt("Введите вес посылки в килограммах", "");
if (Number.isNaN(weight)) {
	alert("Неправильное значение");
} else if (weight <= 0) {
	alert("Некорректный вес посылки");
} else {
	alert(`Ваша посылка весит ${weight}кг`);
}

const delivery = prompt(
	"Введите тип доставки (Стандарт, Экспресс, Премиум)",
	"",
);
switch (delivery) {
	case "Стандарт":
	case "Экспресс":
	case "Премиум":
		alert(`Вы выбрали тип доставки - ${delivery}`);
		break;
	default:
		alert("Неверный тип доставки");
}

console.log("Вариант через if");
let cost;
if (weight < 1) {
	cost = 5;
} else if (weight >= 1 && weight <= 5) {
	cost = 10;
} else cost = 15;
console.log(`Этот вариант считался через if ${cost}`);

console.log("Вариант через тернарного оператора");
const cost2 = weight < 1 ? 5 : weight <= 5 ? 10 : 15;
console.log(`Этот вариант считался через тернарного оператора ${cost2}`);

let deliveryCoefficient;
switch (delivery) {
	case "Стандарт":
		deliveryCoefficient = 1;
		break;
	case "Экспресс":
		deliveryCoefficient = 1.5;
		break;
	case "Премиум":
		deliveryCoefficient = 2;
		break;
}

const totalCost = cost * deliveryCoefficient;
alert(`Итоговая стоимость доставки: ${totalCost}$`);
