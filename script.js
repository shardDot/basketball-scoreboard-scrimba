let homeScoreEl = document.getElementById("home-score")
let guestScoreEl = document.getElementById("guest-score")

let homeScore = 0
let guestScore = 0

function resetScore() {
    homeScore = 0
    guestScore = 0

    homeScoreEl.textContent = 0
    guestScoreEl.textContent = 0

}


// Home Functions
function increment1PointH() {
    homeScore+=1
    homeScoreEl.textContent = homeScore
}

function increment2PointH() {
    homeScore+=2
    homeScoreEl.textContent = homeScore
}

function increment3PointH() {
    homeScore+=3
    homeScoreEl.textContent = homeScore
}

// Guest Functions
function increment1PointG() {
    guestScore+=1
    guestScoreEl.textContent = guestScore
}

function increment2PointG() {
    guestScore+=2
    guestScoreEl.textContent = guestScore
}

function increment3PointG() {
    guestScore+=3
    guestScoreEl.textContent = guestScore
}