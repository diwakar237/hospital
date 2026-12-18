const text = document.querySelector("#message");
const button = document.querySelector("#switchBtn");

// 1. Track the current state
let isLightOn = false;

button.addEventListener("click", function() {
    // 2. Flip the state (! means "the opposite of")
    isLightOn = !isLightOn;

    // 3. Make a decision based on the new state
    if (isLightOn === true) {
        text.textContent = "Light is ON!";
        document.body.classList.add("light-on");
    } else {
        text.textContent = "Light is OFF";
        document.body.classList.remove("light-on");
    }
});
