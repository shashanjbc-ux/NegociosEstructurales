const bridge = window.PhoneAppsBridge;

export function open() {
    bridge.setHeader("CLIMA", "Bogotá · Pronóstico");
    bridge.content.innerHTML = `
        <div style="background:linear-gradient(135deg,#0284c7,#6366f1);color:#fff;border-radius:20px;padding:1.4rem;text-align:center">
            <span style="font-size:2.9rem">⛅</span><h2 style="font-size:2.5rem;font-weight:900">21°C</h2>
            <p>Parcialmente nublado · Ideal para programar</p>
        </div>`;
}
