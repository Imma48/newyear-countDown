const yearEl = document.querySelector(".year");
const dayEl = document.getElementById("day");
const hourEl = document.getElementById("hour");
const minuteEl = document.getElementById("minute");
const secondEl = document.getElementById("second");

const date = new Date();
const year = date.getFullYear();
const newYear = year + 1;
// const day = date.getDay();
// const hours = date.getHours();
// const minutes = date.getMinutes();

yearEl.innerText = year;

function updateCountdown() {
  const now = new Date().getTime();
  const newYearDate = new Date(newYear, 0, 1).getTime();
  const gap = newYearDate - now;

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const d = Math.floor(gap / day);
  const h = Math.floor((gap % day) / hour);
  const m = Math.floor((gap % hour) / minute);
  const s = Math.floor((gap % minute) / second);
  dayEl.innerText = d;
  hourEl.innerText = h;
  minuteEl.innerText = m;
  secondEl.innerText = s;
  setTimeout(updateCountdown, 1000);
}
updateCountdown();
