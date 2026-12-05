const tips = [
"Keep your curls moisturized between wash days.",
"Use a satin pillowcase to help prevent frizz.",
"Apply leave-in conditioner to damp hair.",
"Avoid excessive heat to protect your curls.",
"Use a wide-tooth comb to gently detangle."
];

let currentTip = 0;

function showTip() {
    document.getElementById("hairTip").textContent =
        tips[currentTip];

    currentTip = (currentTip + 1) % tips.length;
}
