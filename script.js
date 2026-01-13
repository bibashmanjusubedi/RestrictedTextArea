const textarea = document.getElementById("message");
const counter = document.getElementById("counter");
const box = textarea.closest(".box");
const MAX = parseInt(textarea.getAttribute("maxlength"),10);

function updateCounter(){
    let value = textarea.value;

    // Enforce max character ( in case of pasted text)
    if (value.length > MAX ){
        value = value.slice(0, MAX);
        textarea.value = value;
    }


    const length = value.length;
    counter.textContent = `${length}/ ${MAX}`;

    if (length >= MAX) {
        box.classList.add("error");
    } else {
        box.classList.remove("error");
    }

}

textarea.addEventListener("input", updateCounter);

// Initialize on load
updateCounter();