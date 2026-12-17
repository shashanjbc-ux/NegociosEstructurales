const bridge = window.PhoneAppsBridge;

export function open() {
    bridge.setHeader("NOTAS", "Bloc Rápido");
    bridge.content.innerHTML = `<textarea id="quickNoteArea" style="flex:1;width:100%;background:var(--bg-elevated);color:var(--text-main);border:1px solid var(--border-color);border-radius:16px;padding:1rem;font-family:inherit;font-size:.88rem;resize:none;outline:none" placeholder="Escribe tus ideas locas aquí...">${localStorage.getItem("ne-phone-note") || "• Negocios Estructurales en ASP.NET Core C#\n• Sin base de datos, pura creatividad 🚀"}</textarea>`;
    bridge.content.querySelector("#quickNoteArea").addEventListener("input", event => {
        localStorage.setItem("ne-phone-note", event.target.value);
    });
}
