// ПРАКТИЧЕСКАЯ ЧАСТЬ


// 1. РАБОТА С ОБЪЕКТОМ «ДНИ НЕДЕЛИ»

console.log("1. Объект с днями недели");

// Создаём объект.
// Числа 1–7 выступают ключами,
// а названия дней недели — значениями.
const weekDays = {
  1: "Понедельник",
  2: "Вторник",
  3: "Среда",
  4: "Четверг",
  5: "Пятница",
  6: "Суббота",
  7: "Воскресенье",
};

// Выводим объект целиком.
console.log("Дни недели:", weekDays);

// Получаем значение по ключу 3.
// В объекте ключу 3 соответствует строка "Среда".
const thirdDay = weekDays[3];

console.log("Третий день недели:", thirdDay);

// delete удаляет свойство объекта по указанному ключу.
// Удаляем воскресенье с ключом 7.
delete weekDays[7];

console.log("После удаления воскресенья:", weekDays);

console.log();


// 2. ИСПОЛЬЗОВАНИЕ MAP

console.log("2. Map с днями недели");

// new Map() создаёт новую коллекцию Map.
//
// Внутри передаём массив пар:
// [ключ, значение].
const weekDaysMap = new Map([
  [1, "Понедельник"],
  [2, "Вторник"],
  [3, "Среда"],
  [4, "Четверг"],
  [5, "Пятница"],
  [6, "Суббота"],
  [7, "Воскресенье"],
]);

// Выводим всю коллекцию Map.
console.log("Дни недели Map:", weekDaysMap);

// get(3) получает значение,
// которое хранится по ключу 3.
const thirdDayFromMap = weekDaysMap.get(3);

console.log("Третий день недели Map:", thirdDayFromMap);

// delete(7) удаляет из Map
// элемент с ключом 7.
weekDaysMap.delete(7);

console.log("После удаления воскресенья:", weekDaysMap);

console.log();


// 3. ИСПОЛЬЗОВАНИЕ SET

console.log("3. Set с днями недели");

// new Set() создаёт коллекцию уникальных значений.
//
// Если передать одинаковое значение несколько раз,
// в Set оно всё равно сохранится только один раз.
const weekDaysSet = new Set([
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота",
  "Воскресенье",
]);

console.log("Дни недели Set:", weekDaysSet);

// delete() удаляет указанное значение из Set.
weekDaysSet.delete("Воскресенье");

console.log("После удаления воскресенья:", weekDaysSet);

// has() проверяет наличие значения.
//
// Метод возвращает:
// true — значение найдено;
// false — значение отсутствует.
const hasWednesday = weekDaysSet.has("Среда");

console.log("Есть ли среда в Set:", hasWednesday);

console.log();


// ДОПОЛНИТЕЛЬНОЕ ЗАДАНИЕ


// 1. ПЕРЕБОР MAP И SET

console.log("Дополнительное задание 1. Перебор Map");

// forEach() выполняет функцию
// для каждого элемента коллекции Map.
//
// value — текущее значение.
// key — текущий ключ.
weekDaysMap.forEach((value, key) => {
  console.log(`День ${key}: ${value}`);
});

console.log();

console.log("Перебор Set");

// В Set нет отдельных ключей,
// поэтому получаем только текущее значение day.
weekDaysSet.forEach((day) => {
  console.log(`День недели: ${day}`);
});

console.log();


// 2. ПРЕОБРАЗОВАНИЯ

console.log("Дополнительное задание 2. Преобразования");

// Object.entries() превращает объект
// в массив пар [ключ, значение].
//
// new Map() создаёт Map из полученных пар.
const mapFromObject = new Map(Object.entries(weekDays));

console.log("Map из объекта:", mapFromObject);

// Array.from() создаёт обычный массив
// из элементов коллекции Set.
const arrayFromSet = Array.from(weekDaysSet);

console.log("Массив из Set:", arrayFromSet);