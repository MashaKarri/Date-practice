console.dir(Date);

// const currentDate = new Date();
// console.log(currentDate);

// console.log(Date.now());

const startBtn = document.querySelector(".startBtn");
const endBtn = document.querySelector(".endBtn");
const timCon = document.querySelector(".time");

let startTime;
let endTime;
let interval = null;
let passed;

startBtn.addEventListener("click", () => {
  startTime = Date.now();
  console.log(startTime);

  interval = setInterval(() => {
    endTime = Date.now();
    console.log(endTime);
  }, 1000);
});

endBtn.addEventListener("click", () => {
  clearInterval(interval);
  passed = endTime - startTime;

  const totalSeconds = Math.floor(passed / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  timCon.textContent = `Пройшло ${minutes} хв ${seconds} сек`;
});


// 1. Створити функцію, яка повертає поточну дату та час.
function currentDateTime() {
  return new Date();
}
console.log(currentDateTime());

// 2. Створити функцію, яка приймає дату та повертає рік.
function getYear(date) {
  return date.getFullYear();
}
console.log(getYear(new Date()));

// 3. Створити функцію, яка приймає дату та повертає місяць.
function getMonth(date) {
  return date.getMonth() + 1;
}
console.log(getMonth(new Date()));

// 4. Створити функцію, яка приймає дату та повертає день місяця.
function getDay(date) {
  return date.getDate();
}
console.log(getDay(new Date()));

// 5. Створити функцію, яка приймає дату та повертає години.
function getHours(date) {
  return date.getHours();
}
console.log(getHours(new Date()));

// 6. Створити функцію, яка приймає дату та повертає хвилини.
function getMinutes(date) {
  return date.getMinutes();
}
console.log(getMinutes(new Date()));

// 7. Створити функцію, яка приймає дату та повертає секунди.
function getSeconds(date) {
  return date.getSeconds();
}
console.log(getSeconds(new Date()));

// 8. Створити функцію, яка перевіряє чи є дата вихідним днем (субота або неділя).
function isWeekend(date) {
  const day = date.getDay();
  return day === 0 || day === 6;
}
console.log(isWeekend(new Date()));

// 9. Створити функцію, яка порівнює дві дати та повертає різницю в днях.
function differInDays(firstDateStr, secondDateStr) {
  const milSinDay = 24 * 60 * 60 * 1000;
  const first = new Date(Date.parse(firstDateStr));
  const second = new Date(Date(Date.parse(secondDateStr)));
  const result = Math.floor((first - second) / milSinDay);

  return result;
}
console.log(differInDays("2025-11-30", "2025-11-25"));

// 10. Створити функцію, яка приймає дату та кількість днів, та повертає
// нову дату після додавання цієї кількості днів.
function addDays(date, days) {
  return date.getDate() + days;
}
console.log(addDays(new Date(), 3));


// Date.toLocaleString() - переводить у потрібний формат
const options = {
  weekday: "long",
  year: "numeric",
  month: "numeric",
  day: "numeric",
};

const finalResult = new Date().toLocaleString("uk-UK", options);
console.log(finalResult);


// 1. Створіть функцію getSecondsToTomorrow(), що повертає кількість секунд до завтра.
// Наприклад, якщо зараз 23:00, то: getSecondsToTomorrow() === 3600
// Р.S. Функція повинна працювати в будь-який день, "сьогодні" не є жорстко закодованим.
function getSecondsToTomorrow() {
  const now = new Date();
  const tomorrow = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1
  );
  const diffInMs = tomorrow - now;
  return Math.floor(diffInMs / 1000);
}

console.log(getSecondsToTomorrow());


// 2. Напишіть функцію getLastDayOfMonth(year, month), що повертає останній день місяця.
// Іноді це 30-е, 31-ше або навіть 28/29-е для лютого.
// Параметри:
// year – чотиризначний рік, наприклад 2012.
// month – місяць, від 0 to 11.
// Наприклад, getLastDayOfMonth(2012, 1) = 29 (високосний рік, лютий).
function getLastDayOfMonth(year, month) {
  let date = new Date(year, month + 1, 0);
  return date.getDate();
}

console.log(getLastDayOfMonth(2012, 1));
console.log(getLastDayOfMonth(2025, 11));
console.log(getLastDayOfMonth(1997, 3));
