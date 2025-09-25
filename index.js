let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let incrementEl = document.getElementById("increment-el")
let resetEl = document.getElementById("reset-btn")
let count = 0

function increment() {
    count += 1
    countEl.textContent = count
}

function save() {
    let countStr = count + " - "
    incrementEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}

function reset() {
    countEl.textContent = 0
    count = 0
    incrementEl.textContent = ""
    // resetEl.classList.remove("reset-btn--is-visible")
}
