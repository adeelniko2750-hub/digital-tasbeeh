let count = localStorage.getItem("tasbeehCount")
    ? parseInt(localStorage.getItem("tasbeehCount"))
    : 0;

const counter = document.getElementById("counter");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const reset = document.getElementById("reset");

counter.textContent = count;

function saveCount() {
    localStorage.setItem("tasbeehCount", count);
}

plus.addEventListener("click", () => {
    count++;
    counter.textContent = count;
    saveCount();
});

minus.addEventListener("click", () => {
    if (count > 0) {
        count--;
        counter.textContent = count;
        saveCount();
    }
});

reset.addEventListener("click", () => {
    count = 0;
    counter.textContent = count;
    localStorage.removeItem("tasbeehCount");
});