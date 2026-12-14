const targetDate = new Date("december 18, 2026 12:00:00").getTime();

function timer() {
    const currentdate = new Date().getTime();
    const difference = targetDate - currentdate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    console.log(days + "d " + hours + "h " + minutes + "m " + seconds + "s ");

    document.getElementById("days").innerHTML = days + "d" + " ";
    document.getElementById("hours").innerHTML = hours + "h" + " ";
    document.getElementById("minutes").innerHTML = minutes + "m" + " ";
    document.getElementById("seconds").innerHTML = seconds + "s" + " ";
}
setInterval(timer, 500);