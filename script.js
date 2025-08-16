const days = document.getElementById("day")
const hours = document.getElementById("hour")
const minutes = document.getElementById("minute")
const seconds = document.getElementById("second")
const launchDate = new Date(2025, 7, 22, 4, 30, 30);
function gettime() {
    let newdate = new Date()
    let diff = launchDate - newdate; // difference in ms

    if (diff <= 0) {
        // Timer ended
        days.innerText = "00";
        hours.innerText = "00";
        minutes.innerText = "00";
        seconds.innerText = "00";
        return;
    }

    // Convert difference into time units
    let d = Math.floor(diff / (1000 * 60 * 60 * 24));
    let h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    let m = Math.floor((diff / (1000 * 60)) % 60);
    let s = Math.floor((diff / 1000) % 60);

    // Update HTML
    days.innerText = String(d).padStart(2, '0');
    hours.innerText = String(h).padStart(2, '0');
    minutes.innerText = String(m).padStart(2, '0');
    seconds.innerText = String(s).padStart(2, '0');
}
setInterval(() => {
    gettime();
}, 1000);