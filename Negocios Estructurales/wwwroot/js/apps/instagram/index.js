const bridge = window.PhoneAppsBridge;
const catalogUrl = new URL("./posts.json", import.meta.url);
const fallbackImages = {
    Tecnología: "/js/apps/instagram/tecnologia.svg",
    Música: "/js/apps/instagram/musica.svg",
    Ciencia: "/js/apps/instagram/ciencia.svg",
    Viajes: "/js/apps/instagram/viajes.svg",
    Deportes: "/js/apps/instagram/deportes.svg"
};
const stories = [
    { name: "Tu historia", icon: "➕" },
    { name: "ne.oficial", icon: "🏛️" },
    { name: "musica.top", icon: "🎧" },
    { name: "tech.hub", icon: "🚀" },
    { name: "arte.3d", icon: "🎨" }
];
let posts = null;
let visiblePosts = [];
let shuffledIds = [];
let refreshIndex = 0;

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    })[char]);
}

function shuffle(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function likedPostIds() {
    try {
        const ids = JSON.parse(localStorage.getItem("ne-instagram-liked") || "[]");
        return new Set(Array.isArray(ids) ? ids : []);
    } catch (error) {
        console.warn("No se pudieron leer los Me gusta guardados de Instagram.", error);
        return new Set();
    }
}

function saveLikedPostIds(ids) {
    try {
        localStorage.setItem("ne-instagram-liked", JSON.stringify([...ids]));
    } catch (error) {
        console.warn("No se pudieron guardar los Me gusta de Instagram.", error);
        bridge.showMessage("No se pudo guardar el Me gusta en este dispositivo", 2200);
    }
}

async function loadStyles() {
    const id = "app-style-instagram";
    if (document.getElementById(id)) return;
    await new Promise((resolve, reject) => {
        const link = document.createElement("link");
        link.id = id;
        link.rel = "stylesheet";
        link.href = "/js/apps/instagram/instagram.css";
        link.onload = resolve;
        link.onerror = () => reject(new Error("No se pudo cargar el diseño de Instagram."));
        document.head.appendChild(link);
    });
}

async function loadPosts() {
    if (posts) return;
    const response = await fetch(catalogUrl);
    if (!response.ok) throw new Error(`No se pudo cargar el feed de Instagram (${response.status}).`);
    const catalog = await response.json();
    if (!Array.isArray(catalog) || catalog.length !== 100) {
        throw new Error("El catálogo de Instagram debe contener exactamente 100 publicaciones.");
    }
    const ids = new Set();
    posts = catalog.map(post => {
        if (!Number.isInteger(post.id) || ids.has(post.id)) throw new Error("El catálogo contiene identificadores inválidos o repetidos.");
        ids.add(post.id);
        const photo = /^[a-zA-Z0-9-]+$/.test(post.image || "") ? post.image : "";
        return {
            ...post,
            imageUrl: photo ? `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=800&q=80` : "",
            fallbackUrl: fallbackImages[post.category] || fallbackImages.Tecnología,
            liked: likedPostIds().has(post.id)
        };
    });
    shuffledIds = shuffle(posts.map(post => post.id));
    visiblePosts = takePosts(3);
}

function takePosts(count) {
    if (!posts) return [];
    if (shuffledIds.length < count) {
        const remaining = new Set(shuffledIds);
        shuffledIds = shuffledIds.concat(shuffle(posts.map(post => post.id).filter(id => !remaining.has(id))));
        if (shuffledIds.length < count) shuffledIds = shuffledIds.concat(shuffle(posts.map(post => post.id)));
    }
    const ids = shuffledIds.splice(0, count);
    return ids.map(id => posts.find(post => post.id === id)).filter(Boolean);
}

function renderError(message) {
    bridge.setHeader("INSTAGRAM", "Tu feed");
    bridge.content.innerHTML = `
        <section class="ig-error" role="alert">
            <p>${escapeHtml(message)}</p>
            <button type="button" class="ig-load-more" id="igRetryBtn">Reintentar</button>
        </section>`;
    document.getElementById("igRetryBtn").addEventListener("click", open);
}

function renderFeed() {
    bridge.clearAppTimers();
    bridge.setSubView("main");
    bridge.setHeader("INSTAGRAM", `Para ti · ${posts.length} publicaciones`);
    const likedIds = likedPostIds();

    bridge.content.innerHTML = `
        <div class="ig-feed-heading">
            <div><strong>Tu feed</strong><span>100 publicaciones · fotos con respaldo</span></div>
            <button type="button" id="igRefreshBtn" class="ig-refresh-btn" title="Mostrar publicaciones aleatorias" aria-label="Mostrar publicaciones aleatorias">🔀</button>
        </div>
        <div class="ig-stories" aria-label="Historias">
            ${stories.map(story => `<div class="ig-story"><div class="ig-story-ring"><div class="ig-story-inner">${story.icon}</div></div><span>${story.name}</span></div>`).join("")}
        </div>
        <div class="ig-feed-list">
            ${visiblePosts.map(post => {
                const liked = likedIds.has(post.id);
                return `
                    <article class="ig-post" data-ig-post="${post.id}">
                        <div class="ig-post-top">
                            <span class="ig-avatar">${escapeHtml(post.user.charAt(0).toUpperCase())}</span>
                            <div class="ig-user-details"><strong>@${escapeHtml(post.user)}</strong><span>${escapeHtml(post.category)}</span></div>
                            <span class="ig-post-status">${post.isNew ? "NUEVO" : "NE"}</span>
                        </div>
                        <div class="ig-media-box" data-ig-media="${post.id}" role="button" tabindex="0" aria-label="Dar me gusta a la publicación de @${escapeHtml(post.user)}">
                            <img class="ig-post-photo" src="${post.imageUrl}" data-fallback="${post.fallbackUrl}" alt="Foto de @${escapeHtml(post.user)}: ${escapeHtml(post.caption)}" loading="lazy" decoding="async">
                            <span class="ig-heart-burst" id="igBurst-${post.id}" aria-hidden="true">❤️</span>
                            <span class="ig-views-pill" id="igViews-${post.id}">👁️ ${post.views.toLocaleString("es-CO")} vistas</span>
                        </div>
                        <div class="ig-actions">
                            <div class="ig-action-row">
                                <button class="ig-like-btn ${liked ? "liked" : ""}" id="igLikeBtn-${post.id}" data-ig-like="${post.id}" aria-label="Me gusta">${liked ? "❤️" : "🤍"} ${post.likes.toLocaleString("es-CO")} Me gusta</button>
                                <span class="ig-double-tap-hint">Doble toque para dar me gusta</span>
                            </div>
                            <p><strong>@${escapeHtml(post.user)}</strong> ${escapeHtml(post.caption)}</p>
                        </div>
                    </article>`;
            }).join("")}
        </div>
        <button type="button" id="igRefreshBottomBtn" class="ig-load-more">🔀 Ver otras publicaciones</button>
    `;

    bridge.content.querySelectorAll(".ig-post-photo").forEach(image => {
        image.addEventListener("error", () => {
            if (image.src !== image.dataset.fallback) image.src = image.dataset.fallback;
        }, { once: true });
    });
    document.getElementById("igRefreshBtn").addEventListener("click", refreshFeed);
    document.getElementById("igRefreshBottomBtn").addEventListener("click", refreshFeed);
    bridge.content.querySelectorAll("[data-ig-like]").forEach(button => {
        button.addEventListener("click", () => toggleLike(Number(button.dataset.igLike), false));
    });
    bridge.content.querySelectorAll("[data-ig-media]").forEach(media => {
        media.addEventListener("dblclick", () => toggleLike(Number(media.dataset.igMedia), true));
        media.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleLike(Number(media.dataset.igMedia), true);
            }
        });
    });
    bridge.setActiveInterval(setInterval(() => {
        visiblePosts.forEach(post => {
            post.views += Math.floor(Math.random() * 9) + 2;
            const element = document.getElementById(`igViews-${post.id}`);
            if (element) element.textContent = `👁️ ${post.views.toLocaleString("es-CO")} vistas`;
        });
    }, 2200));
}

function toggleLike(postId, forceLike) {
    const post = posts.find(item => item.id === postId);
    if (!post) return;
    const likedIds = likedPostIds();
    if (forceLike && likedIds.has(postId)) {
        animateHeart(postId);
        return;
    }
    post.liked = !likedIds.has(postId);
    post.likes += post.liked ? 1 : -1;
    if (post.liked) likedIds.add(postId);
    else likedIds.delete(postId);
    saveLikedPostIds(likedIds);
    bridge.playTone("tap");
    const button = document.getElementById(`igLikeBtn-${postId}`);
    if (button) {
        button.classList.toggle("liked", post.liked);
        button.textContent = `${post.liked ? "❤️" : "🤍"} ${post.likes.toLocaleString("es-CO")} Me gusta`;
    }
    if (post.liked) animateHeart(postId);
}

function animateHeart(postId) {
    const heart = document.getElementById(`igBurst-${postId}`);
    if (!heart) return;
    heart.classList.remove("pop");
    void heart.offsetWidth;
    heart.classList.add("pop");
}

function refreshFeed() {
    bridge.playTone("tap");
    refreshIndex++;
    visiblePosts = takePosts(3).map(post => ({ ...post, isNew: true }));
    bridge.showMessage(`📸 Feed actualizado · tanda ${refreshIndex + 1}`, 1800);
    renderFeed();
}

export async function open() {
    try {
        await loadStyles();
        await loadPosts();
        renderFeed();
    } catch (error) {
        console.error("No se pudo abrir Instagram:", error);
        renderError("No se pudo cargar el catálogo de Instagram. Comprueba la conexión e inténtalo otra vez.");
    }
}
