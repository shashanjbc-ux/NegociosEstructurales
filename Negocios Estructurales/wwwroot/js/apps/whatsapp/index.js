const bridge = window.PhoneAppsBridge;

export async function open() {
    await bridge.loadStylesheet("whatsapp");
    bridge.renderLegacyApp("whatsapp");
}
