// =========================================
// 2. RELOJ EN VIVO Y SONIDOS TÁCTILES
// =========================================
let soundEnabled = true;
const phoneRingtoneFrequencies = {
    classic: [880, 660],
    digital: [660, 880, 1174],
    gentle: [523, 659, 784]
};

function getPhoneRingtone() {
    const ringtone = localStorage.getItem("ne-phone-ringtone");
    return Object.prototype.hasOwnProperty.call(phoneRingtoneFrequencies, ringtone) ? ringtone : "classic";
}

function updateAllPhoneClocks() {
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, "0");
    const mins = String(now.getMinutes()).padStart(2, "0");
    const timeStr = `${hrs}:${mins}`;

    ["phoneClock", "lockBigClock", "widgetClock"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = timeStr;
    });

    const dateEl = document.getElementById("lockDate");
    if (dateEl) {
        const options = { weekday: "long", day: "numeric", month: "long" };
        dateEl.textContent = now.toLocaleDateString("es-ES", options);
    }
}

updateAllPhoneClocks();
setInterval(updateAllPhoneClocks, 15000);

function playSynthTone(type) {
    if (!soundEnabled && type !== "ring") return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;

        const playNote = (freq, start, dur, wave = "sine", vol = 0.07) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = wave;
            osc.frequency.setValueAtTime(freq, start);
            gain.gain.setValueAtTime(0.001, start);
            gain.gain.exponentialRampToValueAtTime(vol, start + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(start);
            osc.stop(start + dur);
        };

        if (type === "unlock") {
            playNote(523.25, now, 0.2);
            playNote(659.25, now + 0.1, 0.25);
            playNote(783.99, now + 0.2, 0.35);
        } else if (type === "tap") {
            playNote(640, now, 0.06, "triangle", 0.05);
        } else if (type === "welcome") {
            playNote(440, now, 0.25, "sine", 0.1);
            playNote(554.37, now + 0.12, 0.28, "sine", 0.1);
            playNote(659.25, now + 0.24, 0.35, "sine", 0.11);
            playNote(880, now + 0.38, 0.55, "sine", 0.12);
        } else if (type === "ring") {
            const notes = phoneRingtoneFrequencies[getPhoneRingtone()];
            [0, 0.85].forEach(repeat => {
                notes.forEach((freq, index) => {
                    playNote(freq, now + repeat + index * 0.16, 0.22, "sine", 0.12);
                });
            });
        }
    } catch (e) { }
}

let islandTimeout = null;
function showIslandMessage(text, duration = 2200) {
    const island = document.getElementById("dynamicIsland");
    const islandText = document.getElementById("islandText");
    if (!island || !islandText) return;

    clearTimeout(islandTimeout);
    islandText.textContent = text;
    island.classList.add("expanded");

    if (duration > 0) {
        islandTimeout = setTimeout(() => {
            island.classList.remove("expanded");
            islandText.textContent = spState.isPlaying
                ? `🎵 ${spotifyTracks[spState.currentIdx].title}`
                : "NE OS";
        }, duration);
    }
}

// =========================================
// 3. DESBLOQUEO CON ANIMACIÓN "BIENVENIDO"
// =========================================
const unlockBtn = document.getElementById("unlockBtn");
const lockScreen = document.getElementById("lockScreen");
const unlockWelcomeOverlay = document.getElementById("unlockWelcomeOverlay");
const homeScreen = document.getElementById("homeScreen");
const relockBtn = document.getElementById("relockBtn");
const hwPowerBtn = document.getElementById("hwPowerBtn");

function unlockPhone() {
    if (!lockScreen || !homeScreen) return;
    const lockIcon = document.getElementById("lockIcon");
    if (lockIcon) lockIcon.textContent = "🔓";
    playSynthTone("unlock");

    lockScreen.classList.add("unlocked");

    if (unlockWelcomeOverlay) {
        unlockWelcomeOverlay.classList.add("show");
        setTimeout(() => {
            unlockWelcomeOverlay.classList.remove("show");
            homeScreen.classList.add("visible");
            showIslandMessage("✨ Bienvenido a NE OS", 2400);
        }, 1250);
    } else {
        homeScreen.classList.add("visible");
    }
}

function lockPhone() {
    if (!lockScreen || !homeScreen) return;
    closeMiniApp();
    closeRecents();
    const lockIcon = document.getElementById("lockIcon");
    if (lockIcon) lockIcon.textContent = "🔒";
    playSynthTone("tap");
    lockScreen.classList.remove("unlocked");
    homeScreen.classList.remove("visible");
}

if (unlockBtn) unlockBtn.addEventListener("click", unlockPhone);
if (relockBtn) relockBtn.addEventListener("click", lockPhone);
if (hwPowerBtn) {
    hwPowerBtn.addEventListener("click", () => {
        if (lockScreen.classList.contains("unlocked")) lockPhone();
        else unlockPhone();
    });
}

// =========================================
// 4. PORTAL NE -> /Empresa
// =========================================
function launchNegociosEstructurales() {
    const portal = document.getElementById("welcomePortal");
    if (!portal) return;

    playSynthTone("welcome");
    showIslandMessage("🚀 Conectando con NE...", 0);
    portal.classList.add("active");
    portal.setAttribute("aria-hidden", "false");

    setTimeout(() => {
        window.location.href = "/Empresa";
    }, 2050);
}

const neAppBtn = document.getElementById("neAppBtn");
const dockNeBtn = document.getElementById("dockNeBtn");
if (neAppBtn) neAppBtn.addEventListener("click", launchNegociosEstructurales);
if (dockNeBtn) dockNeBtn.addEventListener("click", launchNegociosEstructurales);

// =========================================
