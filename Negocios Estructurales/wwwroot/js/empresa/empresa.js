// =========================================
// 10. LÓGICA DE LA PÁGINA EMPRESA (/Empresa)
// =========================================
const folletosData = [
    {
        tag: "01 · DESARROLLO A MEDIDA",
        title: "Arquitectura Web Rápida",
        desc: "Creamos aplicaciones empresariales ligeras, seguras y listas para escalar sin procesos lentos.",
        points: [
            "⚡ Carga instantánea y diseño adaptable a celular y PC",
            "🔒 Seguridad moderna y código limpio",
            "🧩 Paneles intuitivos hechos a la medida de tu equipo"
        ],
        time: "Entrega estimada: 2 - 4 semanas"
    },
    {
        tag: "02 · AUTOMATIZACIÓN",
        title: "Motores que Trabajan Solos",
        desc: "Conectamos tus herramientas diarias para que los reportes, alertas y cálculos ocurran en segundos.",
        points: [
            "🤖 Eliminación de tareas manuales repetitivas",
            "📊 Procesamiento de datos en tiempo real",
            "🔗 Integración con APIs y servicios externos"
        ],
        time: "Entrega estimada: 1 - 3 semanas"
    },
    {
        tag: "03 · EXPERIENCIA DIGITAL",
        title: "Interfaces que Enamoran",
        desc: "Combinamos estética moderna con micro-interacciones para que tu marca destaque frente a la competencia.",
        points: [
            "🎨 Identidad visual con modo claro y oscuro",
            "✨ Animaciones fluidas sin sacrificar rendimiento",
            "🧭 Navegación enfocada en lo verdaderamente esencial"
        ],
        time: "Entrega estimada: 1 - 2 semanas"
    }
];

const modal = document.getElementById("brochureModal");

function openBrochure(index) {
    if (!modal) return;
    const item = folletosData[index];
    if (!item) return;

    document.getElementById("modalTag").textContent = item.tag;
    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalDesc").textContent = item.desc;
    document.getElementById("modalTime").textContent = item.time;

    const list = document.getElementById("modalPoints");
    list.innerHTML = item.points.map(p => `<li>${p}</li>`).join("");

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
}

function closeBrochure() {
    if (!modal) return;
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
}

const closeModalBtn = document.getElementById("closeModal");
if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeBrochure);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeBrochure();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeBrochure();
    });
}

document.querySelectorAll(".brochure-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0)";
    });
});

const slogans = [
    {
        title: "Ideas audaces convertidas en software real.",
        sub: "Diseñamos herramientas rápidas, interfaces memorables y sistemas a medida sin complicaciones innecesarias."
    },
    {
        title: "Tecnología con energía, diseño con propósito.",
        sub: "Menos relleno, más impacto visual y funciones que tus usuarios realmente disfrutan usar."
    },
    {
        title: "Tu empresa, pero a máxima velocidad.",
        sub: "Prototipos vivos, automatización inteligente y experiencias web fuera de lo común."
    }
];

let sloganIdx = 0;
const sparkBtn = document.getElementById("sparkBtn");
if (sparkBtn) {
    sparkBtn.addEventListener("click", () => {
        sloganIdx = (sloganIdx + 1) % slogans.length;
        document.getElementById("heroTitle").textContent = slogans[sloganIdx].title;
        document.getElementById("heroSubtitle").textContent = slogans[sloganIdx].sub;

        document.querySelectorAll(".brochure-card").forEach((c, i) => {
            c.classList.remove("pulse-active");
            setTimeout(() => c.classList.add("pulse-active"), i * 100);
        });
    });
}

const randomIdeaBtn = document.getElementById("randomIdeaBtn");
if (randomIdeaBtn) {
    randomIdeaBtn.addEventListener("click", () => {
        const randomIndex = Math.floor(Math.random() * folletosData.length);
        openBrochure(randomIndex);
    });
}

let countersStarted = false;
const statsStrip = document.querySelector(".stats-strip");
if (statsStrip) {
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !countersStarted) {
            countersStarted = true;
            document.querySelectorAll(".stat-number").forEach(el => {
                const target = parseInt(el.getAttribute("data-target"), 10);
                const suffix = el.getAttribute("data-suffix") || "";
                if (target === 0) {
                    el.textContent = "0" + suffix;
                    return;
                }
                let current = 0;
                const step = Math.max(1, Math.ceil(target / 35));
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    el.textContent = current + suffix;
                }, 25);
            });
        }
    }, { threshold: 0.3 });

    observer.observe(statsStrip);
}

const pillarsData = [
    {
        tag: "FASE INICIAL",
        title: "Estructura limpia y sin peso extra",
        desc: "Arrancamos definiendo exactamente lo que tu empresa necesita mostrar y resolver, eliminando módulos innecesarios que frenan la experiencia.",
        chips: ["⚡ Carga instantánea", "🎯 Claridad visual"]
    },
    {
        tag: "INTERACTIVIDAD",
        title: "Funciones que responden al instante",
        desc: "Cada botón, tarjeta y transición está pensado para reaccionar en tiempo real, convirtiendo una página informativa en una experiencia dinámica.",
        chips: ["🕹️ Micro-interacciones", "🌓 Modo claro y oscuro"]
    },
    {
        tag: "CRECIMIENTO",
        title: "Listos para conectar nuevas páginas",
        desc: "Tu arquitectura queda preparada para sumar nuevas secciones, herramientas interactivas o mini-aplicaciones en cualquier momento.",
        chips: ["🧩 Modular en C# y JS", "🚀 Escalable sin límites"]
    }
];

document.querySelectorAll(".pillar-tab").forEach(tab => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".pillar-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        const idx = parseInt(tab.getAttribute("data-pillar"), 10);
        const data = pillarsData[idx];
        const panel = document.getElementById("pillarPanel");

        panel.style.opacity = "0";
        panel.style.transform = "translateY(6px)";

        setTimeout(() => {
            document.getElementById("pillarTag").textContent = data.tag;
            document.getElementById("pillarTitle").textContent = data.title;
            document.getElementById("pillarDesc").textContent = data.desc;
            document.getElementById("pillarHighlights").innerHTML = data.chips
                .map(c => `<div class="highlight-chip">${c}</div>`)
                .join("");

            panel.style.opacity = "1";
            panel.style.transform = "translateY(0)";
        }, 160);
    });
});

const adventureText = document.getElementById("adventureText");
if (adventureText) {
    adventureText.addEventListener("click", () => {
        adventureText.classList.remove("boom");
        void adventureText.offsetWidth;
        adventureText.classList.add("boom");
    });
}