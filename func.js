//Initialize Variables
let secondsGone = 0;
let interval = null;
const time = document.getElementById("time")

//Functions
function padStart(value) {
    return String(value).padStart(2, "0");
}
function setTime() {
    const minutes = Math.floor(secondsGone / 60)
    const seconds = secondsGone % 60
    time.innerHTML = `${padStart(minutes)}:${padStart(seconds)}`;
}
function timer() {
    secondsGone++;
    setTime();
}
function startClock() {
    if (interval !==null) stopClock()
    interval = setInterval(timer, 1000)
}

function stopClock() {
    clearInterval(interval);
    interval = null;
}

function resetClock() {
    stopClock()
    secondsGone = 0;
    setTime();
}