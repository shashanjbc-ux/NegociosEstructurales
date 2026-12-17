const bridge = window.PhoneAppsBridge;

export async function open() {
    await bridge.loadStylesheet("youtube");
    bridge.renderLegacyApp("youtube");
}
