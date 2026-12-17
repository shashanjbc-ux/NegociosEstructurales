const bridge = window.PhoneAppsBridge;

export function open() {
    bridge.setHeader("FOTOS", "Galería NE");
    bridge.content.innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:.75rem">
            <div style="height:125px;border-radius:16px;background:#0b0c0e;border:1px solid #9eb7d4;display:grid;place-items:center;color:#f2f2ee;font-weight:800">LOGO NE</div>
            <div style="height:125px;border-radius:16px;background:linear-gradient(135deg,#3b82f6,#8b5cf6);display:grid;place-items:center;color:#fff;font-weight:800">UI DARK</div>
            <div style="height:125px;border-radius:16px;background:linear-gradient(135deg,#10b981,#0284c7);display:grid;place-items:center;color:#fff;font-weight:800">C# CORE</div>
            <div style="height:125px;border-radius:16px;background:linear-gradient(135deg,#f59e0b,#ef4444);display:grid;place-items:center;color:#fff;font-weight:800">STUDIO</div>
        </div>`;
}
