let homeEl = document.getElementById("home-el")
let guestEl = document.getElementById("guest-el")
let countEl = document.getElementById("set-el")

let scoreHome = 0
let scoreGuest = 0
let countSet = 0

function addHome() {
    scoreHome += 1
    homeEl.textContent = scoreHome
}

function setCount() {
    countSet += 1
    countEl.textContent = countSet
}

function addGuest() {
    scoreGuest += 1
    guestEl.textContent = scoreGuest
}