const lengthInput = document.getElementById("length");
const widthInput = document.getElementById("width");
const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const dimFactorInput = document.getElementById("dimFactor");
const rateInput = document.getElementById("rate");
const calculateBtn = document.getElementById("calculateBtn");

const dimResult = document.getElementById("dim-result");
const actualBar = document.getElementById("actualBar");
const volBar = document.getElementById("volBar");
const resultText = document.getElementById("resultText");

[lengthInput, widthInput, heightInput, weightInput, dimFactorInput, rateInput]
  .forEach(input => input.addEventListener("input", calculateDIM));

calculateBtn.addEventListener("click", calculateDIM);

function calculateDIM() {
    const L = parseFloat(lengthInput.value);
    const W = parseFloat(widthInput.value);
    const H = parseFloat(heightInput.value);
    const actualWeight = parseFloat(weightInput.value);
    const dimFactor = parseFloat(dimFactorInput.value);
    const rate = parseFloat(rateInput.value);

    if (isNaN(L) || isNaN(W) || isNaN(H) || isNaN(actualWeight) || isNaN(rate)) {
        dimResult.style.display = "none";
        return;
    }

    const volumetricWeight = (L * W * H) / dimFactor;
    const chargeableWeight = Math.max(actualWeight, volumetricWeight);
    const shippingCost = chargeableWeight * rate;

    let savings = 0;

    if (volumetricWeight > actualWeight) {
        savings = (volumetricWeight - actualWeight) * rate;
    }

    // Prevent divide-by-zero issues
    const maxWeight = Math.max(actualWeight, volumetricWeight);
    const actualPercent = (actualWeight / maxWeight) * 100;
    const volPercent = (volumetricWeight / maxWeight) * 100;

    // Animate bars
    actualBar.style.width = actualPercent + "%";
    volBar.style.width = volPercent + "%";

    let message = "";
    let recommendation = "";

    if (volumetricWeight > actualWeight) {
        message = "⚠️  You're currently charged based on volumetric weight. This means you are paying for volume rather than actual mass.<br><br> Some products are naturally bulky and this may be unavoidable — but if excess air or oversized cartons are used, packaging optimisation could reduce your shipping cost.<br>";
        const diff = ((volumetricWeight - actualWeight) / actualWeight) * 100;

        if (diff > 50) {
            recommendation = "Significant inefficiency detected. Consider a smaller carton.";
        } else if (diff > 20) {
            recommendation = "Moderate optimisation possible.";
        } else {
            recommendation = "Slight optimisation possible.";
        }

        dimResult.style.borderLeftColor = "#c0392b";
    } else {
        message = "✅ Charged by actual weight.";
        recommendation = "Your packaging is efficient.";
        dimResult.style.borderLeftColor = "#2c7a3f";
    }

    resultText.innerHTML = `
        <strong>Volumetric Weight:</strong> ${volumetricWeight.toFixed(2)} kg<br>
        <strong>Chargeable Weight:</strong> ${chargeableWeight.toFixed(2)} kg<br>
        <strong>Estimated Shipping Cost:</strong> $${shippingCost.toFixed(2)}<br><br>
        <span style="font-weight:800">${recommendation}</span><br><br>
        ${
            savings > 0
            ? `<span style="color:#c0392b; font-weight:500;">
                💡 You could save $${savings.toFixed(2)} by optimising your packaging.
              </span>`
            : `<span style="color:#2c7a3f; font-weight:500;">
                ✅ Your packaging is already cost-efficient.
              </span>`
        }
        <br><br>
        <span style="font-weight:600">${message}</span>
    `;

    dimResult.style.display = "block";
}