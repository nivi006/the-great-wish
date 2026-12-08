
/* =====================================
   THE GREAT WISH PROJECT 2027
   FREE WISH VERSION
===================================== */

const delay = (ms) =>
    new Promise(resolve => setTimeout(resolve, ms));


/* 1. HOMEPAGE RED TRANSITION */

const seeHowBtn = document.getElementById("seeHowBtn");

if (seeHowBtn) {

    seeHowBtn.addEventListener("click", async () => {

        seeHowBtn.disabled = true;

        const transition = document.createElement("div");

        transition.className = "page-transition";

        document.body.appendChild(transition);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                transition.classList.add("active");
            });
        });

        await delay(1200);

        window.location.href = "details.html";

    });

}


/* 2. BACKEND API HELPER */

async function apiRequest(url, data) {

    const response = await fetch(url, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        credentials: "same-origin",

        body: JSON.stringify(data)

    });

    const text = await response.text();

    let result;

    try {

        result = JSON.parse(text);

    } catch {

        throw new Error(
            "Invalid server response. Please try again."
        );

    }

    if (!response.ok || result.success === false) {

        throw new Error(
            result.message || "Something went wrong."
        );

    }

    return result;

}


/* 3. FREE WISH SUBMISSION */

const wishForm = document.getElementById("wishForm");

const claimBtn = document.getElementById("claimBtn");

if (wishForm) {

    wishForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const details = {

            firstName: document.getElementById("firstName").value.trim(),

            lastName: document.getElementById("lastName").value.trim(),

            state: document.getElementById("state").value.trim(),

            wish: document.getElementById("wish").value.trim()

        };

        if (
            !details.firstName ||
            !details.lastName ||
            !details.state ||
            !details.wish
        ) {

            alert("Please fill in all the details.");

            return;

        }

        claimBtn.disabled = true;

        claimBtn.textContent = "CLAIMING YOUR WISH...";

        try {

            const result = await apiRequest(
                "/api/submit-wish",
                details
            );

            if (result.success !== true) {

                throw new Error(
                    "Your wish could not be saved."
                );

            }

            sessionStorage.removeItem("wishDetails");

            sessionStorage.setItem(
                "wishSubmitted",
                "true"
            );

            window.location.href = "wish.html";

        } catch (error) {

            alert(error.message);

            claimBtn.disabled = false;

            claimBtn.textContent = "CLAIM MY FREE WISH ↗";

        }

    });

}


/* 4. WISH PAGE ELEMENTS */

const wishContainer =
    document.getElementById("wishContainer");

const wishStatus =
    document.getElementById("wishStatus");

const willowStage =
    document.getElementById("willowStage");

const willowStick =
    document.getElementById("willowStick");

const wishInstruction =
    document.getElementById("wishInstruction");

const tapInstruction =
    document.getElementById("tapInstruction");

const finalMessage =
    document.getElementById("finalMessage");


/* 5. INITIALIZE WISH PAGE */

function initializeWishPage() {

    const submitted =
        sessionStorage.getItem("wishSubmitted");

    if (submitted !== "true") {

        wishStatus.textContent =
            "Please submit your wish first.";

        const backLink = document.createElement("a");

        backLink.href = "details.html";

        backLink.textContent = " Make a wish";

        wishStatus.appendChild(backLink);

        return;

    }

    wishStatus.hidden = true;

    wishContainer.hidden = false;

    startWillowAnimation();

}

if (wishContainer) {

    initializeWishPage();

}


/* 6. BOX AND STICK ANIMATION */

async function startWillowAnimation() {

    await delay(400);

    /* BOX APPEARS */

    willowStage.classList.add("reveal");

    wishInstruction.textContent =
        "Your One Wish Willow awaits...";

    await delay(1400);

    /* BOX OPENS */

    willowStage.classList.add("open");

    await delay(1400);

    /* STICK EMERGES FROM BOX */

    willowStage.classList.add("emerge");

    await delay(2100);

    /* STICK IS READY */

    willowStage.classList.add("ready");

    willowStick.disabled = false;

    wishInstruction.textContent =
        "One wish. One moment.";

    tapInstruction.hidden = false;

}


/* 7. BREAK THE WILLOW STICK */

let stickBroken = false;

if (willowStick) {

    willowStick.addEventListener("click", async () => {

        if (stickBroken || willowStick.disabled) {

            return;

        }

        stickBroken = true;

        willowStick.disabled = true;

        tapInstruction.hidden = true;

        willowStage.classList.remove("ready");

        willowStage.classList.add("broken");

        wishInstruction.textContent =
            "Releasing your wish...";

        await delay(1700);

        willowStage.hidden = true;

        wishInstruction.hidden = true;

        finalMessage.hidden = false;

        sessionStorage.removeItem("wishSubmitted");

    });

}
