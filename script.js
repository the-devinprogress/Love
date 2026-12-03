let noCount = 0;


// ================= PAGE 1 TO PAGE 2 =================

function nextPage() {

    document.getElementById("page1").style.display = "none";

    document.getElementById("page2").style.display = "block";

}


// ================= WHEN HE CLICKS NO =================

function sayNo() {

    noCount++;

    let message = document.getElementById("message");

    if (noCount === 1) {

        message.innerHTML =
        "Babyyyy, please think again! 🥺💕<br>Your little girl really wants to go on a date with you!";

    }

    else if (noCount === 2) {

        message.innerHTML =
        "BABYYYYY!! 😭💗<br>Look at your little girl crying now!<br>Don't break her little heart! 🥺";

    }

    else if (noCount === 3) {

        message.innerHTML =
        "Pleaseeeee baby! 🥹<br>Just one date with your favourite girl? ❤️";

    }

    else {

        message.innerHTML =
        "BABY, SERIOUSLY?! 😭<br> But remember, you're stuck with this little girl anyway! Hehehe! 😚❤️"

    }

}


// ================= WHEN HE CLICKS YES =================

function sayYes() {

    document.getElementById("page2").style.display = "none";

    document.getElementById("page3").style.display = "block";

}


// ================= PAGE 3 TO PAGE 4 =================

function showDateOptions() {

    document.getElementById("page3").style.display = "none";

    document.getElementById("page4").style.display = "block";

}


// ================= SELECT CHRISTMAS OR NEW YEAR =================


    function selectDate(date) {

    let message = document.getElementById("date-message");

    if (date === "Christmas") {

        message.innerHTML =
        "Christmas just got a little more special because I get to spend it with you! 🎄🎁💗"

    }

    else if (date === "New Year") {

        message.innerHTML =
        "NEW YEAR WITH MY FAVOURITE HUMANNN! 🎆🥹 Looks like I'm taking my favourite kiss-stealer into the new year! Hehehe! 💋";

    }

}




// ================= SELECT BOTH DATES =================

function selectBoth(event) {

    event.preventDefault();

    document.getElementById("date-message").innerHTML =
    "HEHEHE! TWO DATES WITH YOU SWEETHEART!! 🤭💕<br> Best decision ever!!!";

}