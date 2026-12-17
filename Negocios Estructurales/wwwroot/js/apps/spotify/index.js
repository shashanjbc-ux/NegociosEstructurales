const bridge = window.PhoneAppsBridge;

export async function open() {
    await bridge.loadStylesheet("spotify");
    bridge.renderLegacyApp("spotify");
}
