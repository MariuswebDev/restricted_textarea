const textarea = document.getElementById("message");
const counter = document.getElementById("counter");

const maxLength = 250;

textarea.addEventListener("input", () => {
    let currentLength = textarea.value.length;

    if (currentLength > maxLength) {
        textarea.value = textarea.value.slice(0, maxLength);
        currentLength = maxLength
    }

    counter.textContent = `${currentLength} / ${maxLength}`;

    if (currentLength === maxLength) {
        textarea.classList.add('.limit-reached');
        counter.style.color = 'red';
        counter.textContent = 'You have reached your limit 250 / 250'
    } else {
        textarea.classList.remove('.limit-reached');
        counter.style.color = "#000";
    }
})