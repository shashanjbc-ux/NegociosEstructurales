const bridge = window.PhoneAppsBridge;

export function open() {
    bridge.renderLegacyApp("chrome");
}
