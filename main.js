let dateTime = null;
let msDateTime = 0;

let pDays = document.querySelector("#days");
let pHours = document.querySelector("#hours");
let pMinutes = document.querySelector("#minutes");
let pSeconds = document.querySelector("#seconds");
let spanDate = document.querySelector("#date");
let countDown = document.querySelector("#count-down");

let interval = null;

function startCountdown() {
  if (!dateTime) return;

  clearInterval(interval);
  interval = setInterval(() => {
    let now = new Date().getTime();
    let distance = msDateTime - now;

    if (distance < 0) {
      clearInterval(interval);
      countDown.innerHTML = "<p class='big'>You made it!</p>";
      return;
    }

    const msPerDay = 1000 * 60 * 60 * 24;
    const msPerHour = 1000 * 60 * 60;
    const msPerMinute = 1000 * 60;
    const msPerSecond = 1000;

    let days = Math.floor(distance / msPerDay);
    let hours = Math.floor((distance % msPerDay) / msPerHour);
    let minutes = Math.floor((distance % msPerHour) / msPerMinute);
    let seconds = Math.floor((distance % msPerMinute) / msPerSecond);

    pDays.innerText = days;
    pHours.innerText = hours < 10 ? "0" + hours : hours;
    pMinutes.innerText = minutes < 10 ? "0" + minutes : minutes;
    pSeconds.innerText = seconds < 10 ? "0" + seconds : seconds;
  }, 1000);
}

function resetCountdown() {
  clearInterval(interval);
  dateTime = null;
  msDateTime = 0;

  document.querySelector("#targetDateInput").value = "";
  document.querySelector("#targetTimeInput").value = "";

  spanDate.innerText = "00/00/0000 00:00:00";

  countDown.innerHTML = `
    <span id="days"></span> Days 
    <span id="hours"></span> Hours 
    <span id="minutes"></span> Minutes 
    <span id="seconds"></span> Seconds
  `;
  pDays = document.querySelector("#days");
  pHours = document.querySelector("#hours");
  pMinutes = document.querySelector("#minutes");
  pSeconds = document.querySelector("#seconds");
}

document.querySelector("#startBtn").addEventListener("click", () => {
  const dateInput = document.querySelector("#targetDateInput").value;
  const timeInput = document.querySelector("#targetTimeInput").value;

  if (!dateInput || !timeInput) {
    alert("Por favor selecciona fecha y hora válidas.");
    return;
  }

  // Crear objeto Date con fecha y hora seleccionadas
  dateTime = new Date(dateInput + "T" + timeInput);
  msDateTime = dateTime.getTime();

  spanDate.innerText = dateTime.toLocaleString();

  startCountdown();
});

document.querySelector("#resetBtn").addEventListener("click", () => {
  resetCountdown();
});
