const correctPasscode = "Ashwini";

const input = document.getElementById("passcode");
const button = document.getElementById("unlockBtn");
const error = document.getElementById("error");

button.addEventListener("click", unlockGarden);

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        unlockGarden();
    }
});

function unlockGarden() {

    const enteredPasscode = input.value.trim();

    if (enteredPasscode.toLowerCase() === correctPasscode.toLowerCase()) {

        document.body.classList.add("garden-mode");

        document.body.innerHTML = `

            <div class="garden">

                <div class="sunlight"></div>
                <div class="glow"></div>

                <div class="garden-message">

                    <h1>I LOVE YOU ♡</h1>

                    <p>You make my world bloom.</p>

                    <span>Forever & Always ✨</span>

                </div>

                <div class="butterfly-field" id="butterflyField"></div>

                <div class="petal-field" id="petalField"></div>

                <div class="garden-footer">
                    Made with love ♡
                </div>

            </div>

        `;

        // BUTTERFLIES

        const butterflyField = document.getElementById("butterflyField");

        for (let i = 0; i < 5; i++) {

            const butterfly = document.createElement("span");

            butterfly.className = "butterfly";
            butterfly.textContent = "🦋";

            butterfly.style.left = Math.random() * 85 + "%";
            butterfly.style.top = Math.random() * 65 + "%";

            butterfly.style.animationDelay = i * 1.5 + "s";

            butterflyField.appendChild(butterfly);

        }

        // FALLING PETALS

        const petalField = document.getElementById("petalField");

        const petalSymbols = ["✿", "❀", "✧"];

        for (let i = 0; i < 18; i++) {

            const petal = document.createElement("span");

            petal.className = "falling-petal";

            petal.textContent = petalSymbols[i % petalSymbols.length];

            petal.style.left = Math.random() * 100 + "%";

            petal.style.animationDelay = Math.random() * 10 + "s";

            petal.style.animationDuration =
                (7 + Math.random() * 7) + "s";

            petalField.appendChild(petal);

        }

    } else {

        error.textContent =
            "Oops! That's not the right name. Try again ♡";

    }

}