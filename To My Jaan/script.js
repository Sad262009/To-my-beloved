const startDate = new Date("February 14, 2025 00:36:48").getTime();

function updateTimer() {
    const now = new Date().getTime();
    const difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("timer").innerHTML =
        `❤️ ${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds ❤️`;
}

updateTimer();
setInterval(updateTimer, 1000);
