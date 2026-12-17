const bridge = window.PhoneAppsBridge;

export async function open() {
    await bridge.loadStylesheet("settings");
    bridge.setHeader("SISTEMA", "Ajustes");
    const dark = bridge.getTheme() === "dark";
    const ringtone = bridge.getRingtone();
    bridge.content.innerHTML = `
        <div class="settings-row"><div><strong>Apariencia</strong><p>Claro / Oscuro</p></div><button id="appThemeSwitch" class="btn-primary settings-action">${dark ? "☀️ Claro" : "🌙 Oscuro"}</button></div>
        <div class="settings-row"><div><strong>Sonidos de sistema</strong><p>Efectos táctiles</p></div><button id="appSoundSwitch" class="btn-secondary settings-action">${bridge.getSoundEnabled() ? "🔊 Activo" : "🔇 Mudo"}</button></div>
        <section class="settings-ringtone"><div><strong>Tono del celular y temporizador</strong><p>El mismo tono sonará al terminar la cuenta atrás.</p></div><div class="settings-ringtone-controls"><select id="appRingtoneSelect" aria-label="Tono del celular"><option value="classic" ${ringtone === "classic" ? "selected" : ""}>Clásico</option><option value="digital" ${ringtone === "digital" ? "selected" : ""}>Digital</option><option value="gentle" ${ringtone === "gentle" ? "selected" : ""}>Suave</option></select><button id="appRingtonePreview" class="btn-secondary">▶ Probar tono</button></div></section>`;
    bridge.content.querySelector("#appThemeSwitch").addEventListener("click", event => {
        const next = bridge.getTheme() === "dark" ? "light" : "dark";
        bridge.applyTheme(next);
        event.currentTarget.textContent = next === "dark" ? "☀️ Claro" : "🌙 Oscuro";
    });
    bridge.content.querySelector("#appSoundSwitch").addEventListener("click", event => {
        const enabled = bridge.toggleSound();
        event.currentTarget.textContent = enabled ? "🔊 Activo" : "🔇 Mudo";
    });
    bridge.content.querySelector("#appRingtoneSelect").addEventListener("change", event => {
        bridge.setRingtone(event.target.value);
        bridge.playTone("ring");
    });
    bridge.content.querySelector("#appRingtonePreview").addEventListener("click", () => bridge.playTone("ring"));
}
