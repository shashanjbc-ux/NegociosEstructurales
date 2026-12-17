const bridge = window.PhoneAppsBridge;

export async function open() {
    await bridge.loadStylesheet("camera");
    bridge.setHeader("CÁMARA", "Cámara Pro");
    bridge.content.innerHTML = `
        <div class="cam-viewfinder">
            <span class="badge" id="camZoomLabel">ZOOM 1.0x · HDR</span>
            <div class="cam-focus-box">ENFOQUE NE</div>
            <div style="display:flex;flex-direction:column;align-items:center;gap:.65rem">
                <div style="display:flex;gap:.45rem">
                    <button class="btn-secondary cam-z" data-z="0.5x">0.5x</button><button class="btn-primary cam-z" data-z="1.0x">1x</button><button class="btn-secondary cam-z" data-z="2.0x">2x</button>
                </div>
                <button id="takePhotoBtn" class="cam-shutter" aria-label="Tomar foto"></button>
            </div>
        </div>`;
    bridge.content.querySelectorAll(".cam-z").forEach(button => button.addEventListener("click", () => {
        bridge.content.querySelector("#camZoomLabel").textContent = `ZOOM ${button.dataset.z} · HDR`;
    }));
    bridge.content.querySelector("#takePhotoBtn").addEventListener("click", () => {
        bridge.playTone("tap");
        const flash = document.getElementById("cameraFlash");
        if (flash) {
            flash.classList.remove("flash-now");
            void flash.offsetWidth;
            flash.classList.add("flash-now");
        }
        bridge.showMessage("📸 Foto guardada en Galería", 2000);
    });
}
