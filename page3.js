const tips = [
"Keep your curls moisturized between wash days.",
"Use a satin pillowcase to help prevent frizz.",
"Apply leave-in conditioner to damp hair.",
"Avoid excessive heat to protect your curls.",
"Use a wide-tooth comb to gently detangle."
];

let currentTip = 0;

function showTip() {
currentTip = (currentTip + 1) % tips.length;

document.getElementById("hairTip").textContent =
tips[currentTip];
}

function showTip() {
    document.getElementById("extraTip").innerHTML =
    "Deep condition your curls regularly to keep them soft and healthy!";
}
