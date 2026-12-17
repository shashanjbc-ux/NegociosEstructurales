const bridge = window.PhoneAppsBridge;

export async function open() {
    await bridge.loadStylesheet("calculator");
    bridge.setHeader("UTILIDAD", "Calculadora");
    bridge.content.innerHTML = `
        <div class="calc-wrap">
            <div id="calcDisplay" class="calc-display">0</div>
            <div class="calc-keys">
                <button class="calc-key" data-k="C">C</button><button class="calc-key" data-k="(">(</button><button class="calc-key" data-k=")">)</button><button class="calc-key op" data-k="/">÷</button>
                <button class="calc-key" data-k="7">7</button><button class="calc-key" data-k="8">8</button><button class="calc-key" data-k="9">9</button><button class="calc-key op" data-k="*">×</button>
                <button class="calc-key" data-k="4">4</button><button class="calc-key" data-k="5">5</button><button class="calc-key" data-k="6">6</button><button class="calc-key op" data-k="-">−</button>
                <button class="calc-key" data-k="1">1</button><button class="calc-key" data-k="2">2</button><button class="calc-key" data-k="3">3</button><button class="calc-key op" data-k="+">+</button>
                <button class="calc-key" data-k="0" style="grid-column:span 2">0</button><button class="calc-key" data-k=".">.</button><button class="calc-key eq" data-k="=">=</button>
            </div>
        </div>`;
    let expression = "";
    const display = bridge.content.querySelector("#calcDisplay");
    bridge.content.querySelectorAll(".calc-key").forEach(button => button.addEventListener("click", () => {
        bridge.playTone("tap");
        const key = button.dataset.k;
        if (key === "C") {
            expression = "";
            display.textContent = "0";
        } else if (key === "=") {
            try {
                const result = Function(`"use strict";return (${expression})`)();
                expression = String(Number.isFinite(result) ? Number(result.toFixed(6)) : "Error");
                display.textContent = expression;
            } catch {
                display.textContent = "Error";
                expression = "";
            }
        } else {
            expression += key;
            display.textContent = expression;
        }
    }));
}
