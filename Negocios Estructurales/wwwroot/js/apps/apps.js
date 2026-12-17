// 5. YOUTUBE REAL (5 VIDEOS VARIADOS + REFRESCO TOTAL + BUSCADOR EXACTO)
// =========================================
let youtubeMasterPool = [
    // --- TANDA 1 (5 videos variados) ---
    {
        id: 1,
        ytId: "LXb3EKWsInQ",
        posterUrl: "https://i.ytimg.com/vi/LXb3EKWsInQ/hqdefault.jpg",
        title: "Costa Rica en 4K 60fps HDR · Naturaleza y Vida Salvaje",
        channel: "Jacob + Katie Schwarz",
        initials: "4K",
        views: 14915300,
        likes: 898200,
        duration: "5:13",
        category: "Ciencia"
    },
    {
        id: 2,
        ytId: "60ItHLz5WEA",
        posterUrl: "https://i.ytimg.com/vi/60ItHLz5WEA/hqdefault.jpg",
        title: "Alan Walker - Faded (Video Oficial)",
        channel: "Alan Walker",
        initials: "AW",
        views: 37420150,
        likes: 2841200,
        duration: "3:32",
        category: "Música"
    },
    {
        id: 3,
        ytId: "R6MlUcmOul8",
        posterUrl: "https://i.ytimg.com/vi/R6MlUcmOul8/hqdefault.jpg",
        title: "Tears of Steel · Ciencia Ficción y Efectos VFX en 4K",
        channel: "Blender Foundation",
        initials: "BF",
        views: 7420800,
        likes: 342100,
        duration: "12:14",
        category: "Tecnología"
    },
    {
        id: 4,
        ytId: "pRpeEdMmmQ0",
        posterUrl: "https://i.ytimg.com/vi/pRpeEdMmmQ0/hqdefault.jpg",
        title: "Shakira - Waka Waka · Canción Oficial del Mundial",
        channel: "Shakira",
        initials: "SH",
        views: 41280900,
        likes: 2650000,
        duration: "3:31",
        category: "Deportes"
    },
    {
        id: 5,
        ytId: "aqz-KE-bpKQ",
        posterUrl: "https://i.ytimg.com/vi/aqz-KE-bpKQ/hqdefault.jpg",
        title: "Big Buck Bunny 60fps · Animación Digital Completa",
        channel: "Blender Studio",
        initials: "BS",
        views: 19840200,
        likes: 912000,
        duration: "10:34",
        category: "Entretenimiento"
    },

    // --- TANDA 2 (5 videos completamente distintos) ---
    {
        id: 6,
        ytId: "eRsGyueVLvQ",
        posterUrl: "https://i.ytimg.com/vi/eRsGyueVLvQ/hqdefault.jpg",
        title: "Sintel · Cortometraje Épico de Fantasía y Dragones",
        channel: "Blender Open Movies",
        initials: "OM",
        views: 6190455,
        likes: 289400,
        duration: "14:48",
        category: "Entretenimiento"
    },
    {
        id: 7,
        ytId: "fJ9rUzIMcZQ",
        posterUrl: "https://i.ytimg.com/vi/fJ9rUzIMcZQ/hqdefault.jpg",
        title: "Queen – Bohemian Rhapsody (Video Oficial Remasterizado)",
        channel: "Queen Official",
        initials: "QO",
        views: 48920300,
        likes: 3980000,
        duration: "5:59",
        category: "Música"
    },
    {
        id: 8,
        ytId: "CHSnz0bCaUk",
        posterUrl: "https://i.ytimg.com/vi/CHSnz0bCaUk/hqdefault.jpg",
        title: "Alaska en 8K HDR · Glaciares y Documental Extremo",
        channel: "Ultra HD World",
        initials: "8K",
        views: 11240500,
        likes: 615000,
        duration: "6:18",
        category: "Ciencia"
    },
    {
        id: 9,
        ytId: "M7lc1UVf-VE",
        posterUrl: "https://i.ytimg.com/vi/M7lc1UVf-VE/hqdefault.jpg",
        title: "Desarrollo Web, APIs y Arquitectura Moderna en Vivo",
        channel: "Google Developers",
        initials: "GD",
        views: 4310200,
        likes: 185000,
        duration: "24:10",
        category: "Tecnología"
    },
    {
        id: 10,
        ytId: "ALZHF5UqnU4",
        posterUrl: "https://i.ytimg.com/vi/ALZHF5UqnU4/hqdefault.jpg",
        title: "Marshmello - Alone (Gaming & Electronic Mix)",
        channel: "Marshmello",
        initials: "MM",
        views: 25190420,
        likes: 1989400,
        duration: "3:19",
        category: "Música"
    },

    // --- TANDA 3 (5 videos completamente distintos) ---
    {
        id: 11,
        ytId: "jNQXAC9IVRw",
        posterUrl: "https://i.ytimg.com/vi/jNQXAC9IVRw/hqdefault.jpg",
        title: "Me at the zoo · El Primer Video de la Historia de YouTube",
        channel: "jawed",
        initials: "JW",
        views: 342100500,
        likes: 17200000,
        duration: "0:19",
        category: "Entretenimiento"
    },
    {
        id: 12,
        ytId: "7wtfhZwyrcc",
        posterUrl: "https://i.ytimg.com/vi/7wtfhZwyrcc/hqdefault.jpg",
        title: "Imagine Dragons - Believer (Video Oficial)",
        channel: "ImagineDragons",
        initials: "ID",
        views: 27940100,
        likes: 2150000,
        duration: "3:36",
        category: "Música"
    },
    {
        id: 13,
        ytId: "ysz5S6PUM-U",
        posterUrl: "https://i.ytimg.com/vi/ysz5S6PUM-U/hqdefault.jpg",
        title: "Prueba de Video Streaming HD · Ingeniería Digital",
        channel: "Tech Lab",
        initials: "TL",
        views: 2940100,
        likes: 142000,
        duration: "1:00",
        category: "Tecnología"
    },
    {
        id: 14,
        ytId: "kJQP7kiw5Fk",
        posterUrl: "https://i.ytimg.com/vi/kJQP7kiw5Fk/hqdefault.jpg",
        title: "Luis Fonsi - Despacito ft. Daddy Yankee",
        channel: "Luis Fonsi",
        initials: "LF",
        views: 85901200,
        likes: 5420000,
        duration: "4:41",
        category: "Música"
    },
    {
        id: 15,
        ytId: "9bZkp7q19f0",
        posterUrl: "https://i.ytimg.com/vi/9bZkp7q19f0/hqdefault.jpg",
        title: "PSY - GANGNAM STYLE (강남스타일) M/V",
        channel: "officialpsy",
        initials: "PS",
        views: 53401200,
        likes: 2910000,
        duration: "4:12",
        category: "Entretenimiento"
    }
];

let ytBatchIndex = 0;
let ytCurrentList = youtubeMasterPool.slice(0, 5);
let ytSearchQuery = "";
let youtubeCatalogLoaded = false;
let youtubeCatalogError = "";
let youtubeRandomDecks = {};

function shuffleArray(items) {
    const shuffled = items.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function normalizeCatalogText(text) {
    return String(text || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function escapeHtml(text) {
    return String(text || "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
    })[character]);
}

const youtubeCategoryPhotos = {
    "Música": [
        "photo-1506157786151-b8491531f063",
        "photo-1511379938547-c1f69419868d",
        "photo-1514525253161-7a46d19cd819",
        "photo-1493225457124-a3eb161ffa5f",
        "photo-1516280440614-37939bbacd81"
    ],
    "Tecnología": [
        "photo-1519389950473-47ba0277781c",
        "photo-1521737711867-e3b97375f902",
        "photo-1516321318423-f06f85e504b3",
        "photo-1531297484001-80022131f5a1",
        "photo-1526374965328-7f61d4dc18c5"
    ],
    "Ciencia": [
        "photo-1532094349884-543bc11b234d",
        "photo-1507413245164-6160d8298b31",
        "photo-1451187580459-43490279c0fa",
        "photo-1530026405186-ed1f139313f8"
    ],
    "Deportes": [
        "photo-1461896836934-ffe607ba8211",
        "photo-1574629810360-7efbbe195018",
        "photo-1540747913346-19e32dc3e97e",
        "photo-1517649763962-0c623066013b"
    ]
};

function createYouTubePoster(category, index) {
    const photos = youtubeCategoryPhotos[category] || youtubeCategoryPhotos["Tecnología"];
    const photoId = photos[index % photos.length];
    return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&q=80`;
}

function drawRandomYouTubeBatch(category = "Todos", count = 5) {
    const pool = category === "Todos"
        ? youtubeMasterPool
        : youtubeMasterPool.filter(video => video.category === category);
    if (!pool.length) return [];

    let deck = youtubeRandomDecks[category] || [];
    const availableIds = new Set(pool.map(video => video.id));
    deck = deck.filter(id => availableIds.has(id));
    if (!deck.length) deck = shuffleArray(pool.map(video => video.id));
    const selected = deck.splice(0, Math.min(count, deck.length));
    youtubeRandomDecks[category] = deck;
    return selected.map(id => pool.find(video => video.id === id)).filter(Boolean);
}

async function loadYouTubeCatalog() {
    const response = await fetch("/js/apps/youtube/videos.json");
    if (!response.ok) throw new Error(`No se pudo cargar el catálogo de YouTube (${response.status}).`);
    const categories = await response.json();
    const records = Object.entries(categories).flatMap(([category, videos]) =>
        videos.map(video => ({ ...video, category }))
    );
    if (records.length !== 100) throw new Error(`El catálogo de YouTube debe contener 100 registros; contiene ${records.length}.`);

    youtubeMasterPool = records.map((video, index) => {
        const channel = video.channel || `${video.category} · Recomendado`;
        return {
            id: index + 1,
            ytId: video.ytId || null,
            searchQuery: video.query || `${video.title} ${video.category}`,
            posterUrl: video.ytId
                ? `https://i.ytimg.com/vi/${video.ytId}/hqdefault.jpg`
                : createYouTubePoster(video.category, index),
            fallbackPosterUrl: createYouTubePoster(video.category, index),
            title: video.title,
            channel,
            initials: channel.substring(0, 2).toUpperCase(),
            views: 10000 + ((index * 7919) % 900000),
            likes: 500 + ((index * 431) % 50000),
            duration: video.duration || "HD",
            category: video.category
        };
    });
    youtubeRandomDecks = {};
    ytCurrentList = drawRandomYouTubeBatch("Todos");
    youtubeCatalogLoaded = true;
    if (currentAppKey === "youtube") renderYouTubeFeed();
}

function extractYouTubeIdFromText(text) {
    const clean = text.trim();
    const regex = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = clean.match(regex);
    if (match && match[1]) return match[1];
    if (/^[a-zA-Z0-9_-]{11}$/.test(clean)) return clean;
    return null;
}

function refreshAllYouTubeVideos() {
    ytSearchQuery = "";
    ytCurrentList = drawRandomYouTubeBatch("Todos").map(v => ({
        ...v,
        views: v.views + Math.floor(Math.random() * 1200) + 150,
        isNew: true
    }));
    showIslandMessage("📺 5 videos nuevos cargados", 1800);
    renderYouTubeFeed("Todos");
}

function searchExactYouTubeVideo(rawQuery) {
    const query = rawQuery.trim();
    if (!query) return;
    ytSearchQuery = query;
    playSynthTone("tap");

    // 1. Si pegó un enlace o ID exacto de YouTube, lo abre al instante
    const directId = extractYouTubeIdFromText(query);
    if (directId) {
        const directVideo = {
            id: Date.now(),
            ytId: directId,
            posterUrl: `https://i.ytimg.com/vi/${directId}/hqdefault.jpg`,
            title: `Video de YouTube (${directId})`,
            channel: "YouTube Oficial",
            initials: "YT",
            views: 125400,
            likes: 8400,
            duration: "HD",
            category: "Todos"
        };
        ytCurrentList = [directVideo];
        openYouTubePlayer(directVideo);
        return;
    }

    const qNorm = normalizeCatalogText(query);
    ytCurrentList = youtubeMasterPool.filter(video =>
        normalizeCatalogText([video.title, video.query, video.searchQuery, video.channel, video.category].join(" "))
            .includes(qNorm)
    );
    showIslandMessage(ytCurrentList.length
        ? `🔍 ${ytCurrentList.length} resultados del catálogo`
        : "No hay coincidencias en el catálogo local", 2000);
    if (currentAppKey === "youtube") renderYouTubeFeed("Todos");
}

loadYouTubeCatalog().catch(error => {
    console.error("Error cargando el catálogo local de YouTube:", error);
    youtubeCatalogError = error.message;
    youtubeCatalogLoaded = true;
    if (currentAppKey === "youtube") renderYouTubeFeed();
});

// =========================================
// 6. CANCIONES REALES DE SPOTIFY + PORTADAS OFICIALES
// =========================================
function createFallbackCover(c1, c2, label) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="${c1}"/>
                <stop offset="100%" stop-color="${c2}"/>
            </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#g)"/>
        <circle cx="100" cy="92" r="46" fill="rgba(0,0,0,0.35)"/>
        <circle cx="100" cy="92" r="14" fill="#ffffff"/>
        <text x="100" y="172" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, sans-serif" font-weight="800" font-size="12">${label}</text>
    </svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

let spotifyTracks = [
    {
        title: "Viva La Vida",
        artist: "Coldplay",
        query: "Coldplay Viva La Vida",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        coverImg: createFallbackCover("#7c3aed", "#ef4444", "COLDPLAY")
    },
    {
        title: "Blinding Lights",
        artist: "The Weeknd",
        query: "The Weeknd Blinding Lights",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        coverImg: createFallbackCover("#dc2626", "#111827", "THE WEEKND")
    },
    {
        title: "In the End",
        artist: "Linkin Park",
        query: "Linkin Park In the End",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        coverImg: createFallbackCover("#334155", "#0f172a", "LINKIN PARK")
    },
    {
        title: "Levitating",
        artist: "Dua Lipa",
        query: "Dua Lipa Levitating",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        coverImg: createFallbackCover("#db2777", "#4f46e5", "DUA LIPA")
    },
    {
        title: "Get Lucky",
        artist: "Daft Punk",
        query: "Daft Punk Get Lucky",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        coverImg: createFallbackCover("#f59e0b", "#b45309", "DAFT PUNK")
    },
    {
        title: "Believer",
        artist: "Imagine Dragons",
        query: "Imagine Dragons Believer",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
        coverImg: createFallbackCover("#0284c7", "#1e1b4b", "IMAGINE DRAGONS")
    },
    {
        title: "Bohemian Rhapsody",
        artist: "Queen",
        query: "Queen Bohemian Rhapsody",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
        coverImg: createFallbackCover("#1e293b", "#64748b", "QUEEN")
    },
    {
        title: "Tití Me Preguntó",
        artist: "Bad Bunny",
        query: "Bad Bunny Titi Me Pregunto",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
        coverImg: createFallbackCover("#ef4444", "#f59e0b", "BAD BUNNY")
    },
    {
        title: "Hips Don't Lie",
        artist: "Shakira",
        query: "Shakira Hips Dont Lie",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
        coverImg: createFallbackCover("#ec4899", "#8b5cf6", "SHAKIRA")
    },
    {
        title: "Uptown Funk",
        artist: "Bruno Mars",
        query: "Mark Ronson Uptown Funk Bruno Mars",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
        coverImg: createFallbackCover("#d97706", "#111827", "BRUNO MARS")
    },
    {
        title: "Do I Wanna Know?",
        artist: "Arctic Monkeys",
        query: "Arctic Monkeys Do I Wanna Know",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
        coverImg: createFallbackCover("#0f172a", "#475569", "ARCTIC MONKEYS")
    },
    {
        title: "Wake Me Up",
        artist: "Avicii",
        query: "Avicii Wake Me Up",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
        coverImg: createFallbackCover("#0ea5e9", "#2563eb", "AVICII")
    }
];

let spotifySearchResults = spotifyTracks.map((_, index) => index);
let spotifyVisibleCount = 12;
let spotifyCatalogLoaded = false;
let spotifyCatalogError = "";
let spotifySearchQuery = "";
let spotifyShuffleDeck = [];
let spotifyShuffleEnabled = false;

async function loadSpotifyCatalog() {
    const response = await fetch("/js/apps/spotify/tracks.json");
    if (!response.ok) throw new Error(`No se pudo cargar el catálogo de Spotify (${response.status}).`);
    const categories = await response.json();
    const records = Object.entries(categories).flatMap(([genre, tracks]) =>
        tracks.map(track => ({ ...track, genre }))
    );
    if (records.length !== 100) throw new Error(`El catálogo de Spotify debe contener 100 canciones; contiene ${records.length}.`);

    const colors = [["#7c3aed", "#ef4444"], ["#0284c7", "#1e1b4b"], ["#db2777", "#4f46e5"], ["#059669", "#0f172a"]];
    spotifyTracks = records.map((track, index) => {
        const [start, end] = colors[index % colors.length];
        return {
            ...track,
            id: index + 1,
            query: `${track.artist} ${track.title}`,
            audioUrl: null,
            coverImg: createFallbackCover(start, end, track.artist.toUpperCase().slice(0, 18)),
            hydrated: false,
            hydrationPromise: null
        };
    });
    spotifySearchResults = spotifyTracks.map((_, index) => index);
    spotifyVisibleCount = 12;
    spotifyShuffleDeck = [];
    spotifyCatalogLoaded = true;
    spState.currentIdx = 0;
    if (currentAppKey === "spotify") renderSpotifyUI();
}

async function hydrateSpotifyTrack(track) {
    if (track.audioUrl) return;
    if (track.hydrated) throw new Error(`No hay vista previa disponible para ${track.title}.`);
    if (track.hydrationPromise) return track.hydrationPromise;

    track.hydrationPromise = (async () => {
        const response = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(track.query)}&media=music&entity=song&limit=8`);
        if (!response.ok) throw new Error(`El servicio de vista previa respondió ${response.status}.`);
        const data = await response.json();
        const title = normalizeCatalogText(track.title);
        const artist = normalizeCatalogText(track.artist);
        const hit = (data.results || []).find(item =>
            item.previewUrl &&
            normalizeCatalogText(item.trackName).includes(title) &&
            normalizeCatalogText(item.artistName).includes(artist)
        );
        track.hydrated = true;
        if (!hit) throw new Error(`No se encontró una vista previa para ${track.title}.`);
        track.audioUrl = hit.previewUrl;
        if (hit.artworkUrl100) track.coverImg = hit.artworkUrl100.replace("100x100bb", "300x300bb");
    })();

    try {
        await track.hydrationPromise;
    } finally {
        track.hydrationPromise = null;
    }
}

function searchRealSpotifySongs(term) {
    const query = normalizeCatalogText(term.trim());
    spotifySearchQuery = term.trim();
    spotifySearchResults = spotifyTracks
        .map((track, index) => ({ track, index }))
        .filter(({ track }) => !query || normalizeCatalogText(`${track.title} ${track.artist} ${track.genre}`).includes(query))
        .map(({ index }) => index);
    spotifyVisibleCount = 12;
    spotifyShuffleDeck = [];
    if (spotifySearchResults.length && !spotifySearchResults.includes(spState.currentIdx)) {
        spAudioEl.pause();
        spState.isPlaying = false;
        spState.currentIdx = spotifySearchResults[0];
    }
    if (!spotifySearchResults.length) showIslandMessage("No hay coincidencias en las 100 canciones del catálogo", 2200);
    else showIslandMessage(`🎵 ${spotifySearchResults.length} canciones del catálogo`, 1800);
    if (currentAppKey === "spotify") renderSpotifyUI();
}

loadSpotifyCatalog().catch(error => {
    console.error("Error cargando el catálogo local de Spotify:", error);
    spotifyCatalogError = error.message;
    spotifyCatalogLoaded = true;
    if (currentAppKey === "spotify") renderSpotifyUI();
});

// =========================================
// 7. MOTOR DE AUDIO REAL PARA SPOTIFY
// =========================================
const spAudioEl = document.getElementById("spotifyRealAudio") || new Audio();
const spState = {
    currentIdx: 0,
    isPlaying: false
};

function playRandomSpotifyTrack() {
    if (!spotifySearchResults.length) {
        showIslandMessage("No hay canciones para reproducir al azar", 1800);
        return;
    }
    if (!spotifyShuffleDeck.length) {
        const candidates = spotifySearchResults.length > 1
            ? spotifySearchResults.filter(index => index !== spState.currentIdx)
            : spotifySearchResults;
        spotifyShuffleDeck = shuffleArray(candidates);
    }
    const nextIndex = spotifyShuffleDeck.pop();
    if (Number.isInteger(nextIndex)) playSpotifyTrack(nextIndex, true);
}

function playAdjacentSpotifyTrack(direction) {
    if (!spotifySearchResults.length) return;
    const currentPosition = spotifySearchResults.indexOf(spState.currentIdx);
    const startPosition = currentPosition < 0 ? 0 : currentPosition;
    const targetPosition = (startPosition + direction + spotifySearchResults.length) % spotifySearchResults.length;
    playSpotifyTrack(spotifySearchResults[targetPosition], true);
}

function formatSeconds(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = String(Math.floor(sec % 60)).padStart(2, "0");
    return `${m}:${s}`;
}

function syncIslandMusicState() {
    const eq = document.getElementById("islandWave");
    if (eq) eq.classList.toggle("playing", spState.isPlaying);
    showIslandMessage(
        spState.isPlaying ? `🎵 ${spotifyTracks[spState.currentIdx].title}` : "⏸️ Spotify en pausa",
        2000
    );
}

function playSpotifyTrack(index, autoPlay = true) {
    if (!spotifyTracks.length) return;
    spState.currentIdx = (index + spotifyTracks.length) % spotifyTracks.length;
    const selectedIndex = spState.currentIdx;
    const track = spotifyTracks[spState.currentIdx];

    if (!track.audioUrl) {
        spAudioEl.pause();
        spState.isPlaying = false;
        showIslandMessage(`⏳ Buscando vista previa: ${track.title}`, 1800);
        hydrateSpotifyTrack(track).then(() => {
            if (spState.currentIdx === selectedIndex && track.audioUrl) playSpotifyTrack(selectedIndex, autoPlay);
        }).catch(error => {
            console.error("Error cargando vista previa de Spotify:", error);
            showIslandMessage(error.message || "No se pudo cargar la vista previa", 2400);
            if (currentAppKey === "spotify") renderSpotifyUI();
        });
        if (currentAppKey === "spotify") renderSpotifyUI();
        return;
    }

    if (spAudioEl.src !== track.audioUrl) {
        spAudioEl.src = track.audioUrl;
        spAudioEl.load();
    }

    if (autoPlay) {
        spAudioEl.play().then(() => {
            spState.isPlaying = true;
            syncIslandMusicState();
            if (currentAppKey === "spotify") renderSpotifyUI();
        }).catch(() => {
            spState.isPlaying = false;
            showIslandMessage("⚠️ Toca ▶ para activar audio", 2200);
            if (currentAppKey === "spotify") renderSpotifyUI();
        });
    }
}

spAudioEl.addEventListener("timeupdate", () => {
    if (currentAppKey !== "spotify") return;
    const bar = document.getElementById("spBar");
    const cur = document.getElementById("spCurTime");
    const dur = document.getElementById("spDurTime");
    if (bar && spAudioEl.duration) {
        bar.style.width = `${(spAudioEl.currentTime / spAudioEl.duration) * 100}%`;
    }
    if (cur) cur.textContent = formatSeconds(spAudioEl.currentTime);
    if (dur && spAudioEl.duration) dur.textContent = formatSeconds(spAudioEl.duration);
});

spAudioEl.addEventListener("ended", () => {
    if (spotifyShuffleEnabled) playRandomSpotifyTrack();
    else playAdjacentSpotifyTrack(1);
});

// =========================================
// 8. NAVEGACIÓN (RAYAS · CÍRCULO · TRIÁNGULO) Y MINI-APPS
// =========================================
const miniAppWindow = document.getElementById("miniAppWindow");
const miniAppTitle = document.getElementById("miniAppTitle");
const miniAppBadge = document.getElementById("miniAppBadge");
const miniAppContent = document.getElementById("miniAppContent");
const recentsOverlay = document.getElementById("recentsOverlay");

let currentAppKey = null;
let appSubView = "main";
let recentAppsHistory = [];
let activeAppInterval = null;
let worldClockInterval = null;
let countdownInterval = null;
let countdownDeadline = null;

window.PhoneAppsBridge = {
    content: miniAppContent,
    loadStylesheet(appKey) {
        const href = `/js/apps/${appKey}/${appKey}.css`;
        let link = document.querySelector(`link[href="${href}"]`);
        if (link) return Promise.resolve();
        link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        const loaded = new Promise((resolve, reject) => {
            link.addEventListener("load", resolve, { once: true });
            link.addEventListener("error", () => reject(new Error(`No se pudo cargar el estilo de ${appKey}: ${href}`)), { once: true });
        });
        document.head.appendChild(link);
        return loaded;
    },
    setHeader(badge, title) {
        miniAppBadge.textContent = badge;
        miniAppTitle.textContent = title;
    },
    setSubView(view) {
        appSubView = view;
    },
    setActiveInterval(interval) {
        activeAppInterval = interval;
    },
    clearAppTimers,
    playTone: playSynthTone,
    showMessage: showIslandMessage,
    getTheme: getCurrentTheme,
    applyTheme,
    getRingtone: getPhoneRingtone,
    setRingtone(ringtone) {
        localStorage.setItem("ne-phone-ringtone", ringtone);
    },
    getSoundEnabled() {
        return soundEnabled;
    },
    toggleSound() {
        soundEnabled = !soundEnabled;
        return soundEnabled;
    },
    renderLegacyApp(appKey) {
        const renderers = {
            youtube: () => renderYouTubeFeed("Todos"),
            spotify: renderSpotifyUI,
            whatsapp: renderWhatsAppUI,
            chrome: renderGoogleChromeUI
        };
        if (!renderers[appKey]) throw new Error(`No existe el renderizador legado para ${appKey}.`);
        return renderers[appKey]();
    }
};

function clearAppTimers() {
    clearInterval(activeAppInterval);
    clearInterval(worldClockInterval);
    activeAppInterval = null;
    worldClockInterval = null;
}

function updateCountdownDisplay() {
    const display = document.getElementById("timerDisplay");
    if (!countdownDeadline) return;

    const remaining = Math.max(0, countdownDeadline - Date.now());
    const totalSeconds = Math.ceil(remaining / 1000);
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    if (display) display.textContent = `${hours}:${minutes}:${seconds}`;

    if (remaining === 0) {
        clearInterval(countdownInterval);
        countdownInterval = null;
        countdownDeadline = null;
        const startButton = document.getElementById("timerStartBtn");
        if (startButton) startButton.disabled = false;
        document.querySelectorAll("#timerHours, #timerMinutes, #timerSeconds").forEach(input => input.disabled = false);
        playSynthTone("ring");
        showIslandMessage("⏰ ¡El temporizador terminó!", 3500);
    }
}

function closeMiniApp() {
    clearAppTimers();
    currentAppKey = null;
    appSubView = "main";
    if (miniAppWindow) {
        miniAppWindow.classList.remove("open");
        miniAppWindow.setAttribute("aria-hidden", "true");
    }
    if (miniAppContent) miniAppContent.innerHTML = "";
}

function closeRecents() {
    if (recentsOverlay) {
        recentsOverlay.classList.remove("open");
        recentsOverlay.setAttribute("aria-hidden", "true");
    }
}

// BOTÓN CÍRCULO (INICIO)
const navHomeBtn = document.getElementById("navHomeBtn");
if (navHomeBtn) {
    navHomeBtn.addEventListener("click", () => {
        playSynthTone("tap");
        closeRecents();
        closeMiniApp();
    });
}

// BOTÓN TRIÁNGULO (ATRÁS)
const navBackBtn = document.getElementById("navBackBtn");
if (navBackBtn) {
    navBackBtn.addEventListener("click", () => {
        playSynthTone("tap");
        if (recentsOverlay && recentsOverlay.classList.contains("open")) {
            closeRecents();
            return;
        }
        if (currentAppKey === "youtube" && appSubView === "detail") {
            appSubView = "main";
            renderYouTubeFeed("Todos");
            return;
        }
        if (currentAppKey === "chrome" && appSubView === "detail") {
            appSubView = "main";
            renderGoogleChromeUI();
            return;
        }
        if (miniAppWindow && miniAppWindow.classList.contains("open")) {
            closeMiniApp();
        }
    });
}

// BOTÓN TRES RAYAS (RECIENTES / MULTITAREA)
const navRecentsBtn = document.getElementById("navRecentsBtn");
const clearRecentsBtn = document.getElementById("clearRecentsBtn");
if (navRecentsBtn) {
    navRecentsBtn.addEventListener("click", () => {
        playSynthTone("tap");
        if (!lockScreen.classList.contains("unlocked")) return;

        if (recentsOverlay.classList.contains("open")) {
            closeRecents();
            return;
        }

        const list = document.getElementById("recentsList");
        if (recentAppsHistory.length === 0) {
            list.innerHTML = `<p style="color:#b8b0cc; text-align:center; margin-top:3rem;">No hay aplicaciones abiertas recientemente.</p>`;
        } else {
            list.innerHTML = recentAppsHistory.map(item => `
                <div class="recent-card" data-open-recent="${item.key}">
                    <div>
                        <strong>${item.label}</strong>
                        <p style="font-size:0.75rem; color:var(--text-muted);">Toca para volver a abrir</p>
                    </div>
                    <span style="color:#9eb7d4; font-weight:800;">Abrir →</span>
                </div>
            `).join("");

            list.querySelectorAll("[data-open-recent]").forEach(card => {
                card.addEventListener("click", () => {
                    const key = card.getAttribute("data-open-recent");
                    closeRecents();
                    openMiniApp(key);
                });
            });
        }

        recentsOverlay.classList.add("open");
        recentsOverlay.setAttribute("aria-hidden", "false");
    });
}

if (clearRecentsBtn) {
    clearRecentsBtn.addEventListener("click", () => {
        playSynthTone("tap");
        recentAppsHistory = [];
        closeRecents();
        closeMiniApp();
        showIslandMessage("🧹 Memoria liberada", 1800);
    });
}

// =========================================
// 9. RENDERIZADORES DE YOUTUBE, SPOTIFY, WHATSAPP, GOOGLE E INSTAGRAM
// =========================================
function renderYouTubeFeed(category = "Todos") {
    clearAppTimers();
    appSubView = "main";
    miniAppBadge.textContent = "YOUTUBE";
    miniAppTitle.textContent = youtubeCatalogError
        ? "Catálogo no disponible"
        : ytSearchQuery
        ? `Resultados: ${ytSearchQuery}`
        : youtubeCatalogLoaded ? `Para ti · ${ytCurrentList.length} videos` : "Cargando catálogo...";

    const filtered = youtubeCatalogLoaded && !youtubeCatalogError ? ytCurrentList : [];

    miniAppContent.innerHTML = `
        <form id="ytSearchForm" style="display:flex; gap:0.38rem;">
            <input
                type="text"
                id="ytSearchInput"
                value="${escapeHtml(ytSearchQuery)}"
                placeholder="Buscar video exacto o pegar link YT..."
                autocomplete="off"
                style="flex:1; background:var(--bg-elevated); color:var(--text-main); border:1px solid var(--border-color); border-radius:999px; padding:0.42rem 0.85rem; font-size:0.75rem; outline:none;"
            />
            <button type="submit" class="btn-primary" style="padding:0.4rem 0.75rem; font-size:0.75rem;" title="Buscar video">🔍</button>
            <button type="button" id="ytRefreshBtn" class="btn-secondary" style="padding:0.4rem 0.72rem; font-size:0.75rem;" title="Videos aleatorios">🔀</button>
        </form>

        <div style="display:flex; gap:0.32rem; flex-wrap:wrap;">
            ${["Todos", "Música", "Tecnología", "Ciencia", "Deportes"].map(cat => `
                <button type="button" class="yt-chip ${cat === category ? "active" : ""}" data-yt-cat="${cat}" style="font-size:0.68rem; padding:0.22rem 0.56rem;">${cat}</button>
            `).join("")}
        </div>

        <div class="yt-feed-list" id="ytFeedContainer">
            ${!youtubeCatalogLoaded ? `<p style="text-align:center; font-size:0.78rem; color:var(--text-muted); padding:1.4rem 0;">Cargando los 100 videos...</p>` : ""}
            ${youtubeCatalogError ? `<p style="text-align:center; font-size:0.78rem; color:var(--text-muted); padding:1.4rem 0;">No se pudo cargar el catálogo de videos.</p>` : ""}
            ${youtubeCatalogLoaded && filtered.length === 0 ? `<p style="text-align:center; font-size:0.78rem; color:var(--text-muted); padding:1.4rem 0;">No hay coincidencias en los 100 elementos del catálogo. Puedes pegar un enlace o ID de YouTube.</p>` : ""}
            ${filtered.map(v => `
                <article class="yt-video-card" data-yt-id="${v.id}">
                    <div class="yt-thumb">
                        <img class="yt-thumb-img" src="${v.posterUrl}" alt="Miniatura de ${escapeHtml(v.title)}" loading="lazy" onerror="this.onerror=null;this.src='${v.fallbackPosterUrl}'" />
                        ${v.isNew ? `<span class="yt-new-badge">✨ NUEVO</span>` : ""}
                        <div class="yt-play-circle">▶</div>
                        <span class="yt-duration">${v.duration}</span>
                    </div>
                    <div class="yt-meta">
                        <div class="yt-channel-avatar">${v.initials}</div>
                        <div class="yt-info">
                            <h4>${v.title}</h4>
                            <span>${v.channel} · ${v.views.toLocaleString("es-CO")} vistas</span>
                        </div>
                    </div>
                </article>
            `).join("")}
        </div>

        <button type="button" id="ytRefreshBottomBtn" class="btn-secondary" style="width:100%; justify-content:center; padding:0.6rem; font-size:0.78rem;">
            ↻ Refrescar y cambiar los 5 videos
        </button>
    `;

    document.getElementById("ytSearchForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const q = document.getElementById("ytSearchInput").value;
        if (q.trim()) searchExactYouTubeVideo(q);
    });

    miniAppContent.querySelectorAll("[data-yt-cat]").forEach(btn => {
        btn.addEventListener("click", () => {
            playSynthTone("tap");
            ytSearchQuery = "";
            const selectedCategory = btn.getAttribute("data-yt-cat");
            ytCurrentList = drawRandomYouTubeBatch(selectedCategory);
            renderYouTubeFeed(selectedCategory);
        });
    });

    document.getElementById("ytRefreshBtn").addEventListener("click", () => {
        playSynthTone("tap");
        refreshAllYouTubeVideos();
    });

    document.getElementById("ytRefreshBottomBtn").addEventListener("click", () => {
        playSynthTone("tap");
        refreshAllYouTubeVideos();
    });

    miniAppContent.querySelectorAll("[data-yt-id]").forEach(card => {
        card.addEventListener("click", () => {
            const id = parseInt(card.getAttribute("data-yt-id"), 10);
            const found = filtered.find(item => item.id === id) || youtubeMasterPool.find(item => item.id === id);
            if (found) openYouTubePlayer(found);
        });
    });
}

let youtubePlayerRequestId = 0;

async function openYouTubePlayer(video) {
    clearAppTimers();
    appSubView = "detail";
    if (!video) return;

    if (!spAudioEl.paused) {
        spAudioEl.pause();
        spState.isPlaying = false;
    }

    video.views++;
    playSynthTone("tap");
    const requestId = ++youtubePlayerRequestId;

    if (!video.ytId) {
        miniAppContent.innerHTML = `
            <div class="yt-real-player-box" style="display:grid; place-items:center; color:#fff; text-align:center; padding:1rem;">
                <p>Buscando el video en YouTube...</p>
            </div>
            <h3 style="font-size:0.98rem; line-height:1.3;">${escapeHtml(video.title)}</h3>
        `;
        try {
            const response = await fetch(`/api/youtube/resolve?query=${encodeURIComponent(video.searchQuery || video.title)}`);
            const data = await response.json();
            if (!response.ok || !Array.isArray(data.ids) || !data.ids.length) {
                throw new Error(data.error || "No encontramos un video disponible.");
            }
            if (requestId !== youtubePlayerRequestId || appSubView !== "detail") return;
            video.ytId = data.ids[0];
        } catch (error) {
            if (requestId !== youtubePlayerRequestId || appSubView !== "detail") return;
            console.error("No se pudo resolver el video de YouTube:", error);
            miniAppContent.innerHTML = `
                <div class="yt-real-player-box" style="display:grid; place-items:center; color:#fff; text-align:center; padding:1rem;">
                    <p>No se pudo cargar el reproductor. Revisa tu conexión e inténtalo otra vez.</p>
                </div>
                <h3 style="font-size:0.98rem; line-height:1.3;">${escapeHtml(video.title)}</h3>
                <a class="btn-primary" href="https://www.youtube.com/results?search_query=${encodeURIComponent(video.searchQuery || video.title)}" target="_blank" rel="noopener noreferrer">Abrir búsqueda en YouTube</a>
            `;
            return;
        }
    }

    renderYouTubeVideoPlayer(video);
}

function renderYouTubeVideoPlayer(video) {
    const embedSrc = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.ytId)}?autoplay=1&rel=0&playsinline=1&origin=${encodeURIComponent(window.location.origin)}`;
    miniAppContent.innerHTML = `
        <div class="yt-real-player-box" id="ytPlayerContainer">
            <iframe
                src="${embedSrc}"
                title="${escapeHtml(video.title)}"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
                style="width:100%; height:100%; border:none; display:block;">
            </iframe>
        </div>
        <div>
            <h3 style="font-size:0.98rem; line-height:1.3;">${escapeHtml(video.title)}</h3>
            <p id="ytLiveViews" style="font-size:0.76rem; color:var(--text-muted); margin-top:0.25rem;">
                ${escapeHtml(video.channel)} · ${video.views.toLocaleString("es-CO")} vistas
            </p>
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button id="ytLikeVideoBtn" class="btn-secondary" style="padding:0.38rem 0.85rem; font-size:0.78rem;">👍 ${video.likes.toLocaleString("es-CO")}</button>
            <button id="ytSubBtn" class="btn-primary" style="padding:0.38rem 0.85rem; font-size:0.78rem;">Suscribirse</button>
        </div>
        <p style="font-size:0.74rem; color:var(--text-muted);">Usa el botón <strong>◁ Triángulo</strong> abajo para volver a la lista de videos.</p>
    `;

    document.getElementById("ytLikeVideoBtn").addEventListener("click", (e) => {
        video.likes++;
        playSynthTone("tap");
        e.target.textContent = `👍 ${video.likes.toLocaleString("es-CO")}`;
    });

    document.getElementById("ytSubBtn").addEventListener("click", (e) => {
        playSynthTone("unlock");
        e.target.textContent = "✓ Suscrito";
    });

    activeAppInterval = setInterval(() => {
        video.views += Math.floor(Math.random() * 14) + 3;
        const el = document.getElementById("ytLiveViews");
        if (el) el.textContent = `${escapeHtml(video.channel)} · ${video.views.toLocaleString("es-CO")} vistas`;
    }, 2200);
}

function renderSpotifyUI() {
    clearAppTimers();
    miniAppBadge.textContent = "SPOTIFY";
    miniAppTitle.textContent = spotifyCatalogError
        ? "Catálogo no disponible"
        : spotifyCatalogLoaded ? `Música · ${spotifySearchResults.length} temas` : "Cargando catálogo...";
    if (!spotifyCatalogLoaded) {
        miniAppContent.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:1.5rem;">Cargando las 100 canciones...</p>`;
        return;
    }
    if (spotifyCatalogError) {
        miniAppContent.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:1.5rem;">No se pudo cargar el catálogo de canciones. Inténtalo de nuevo más tarde.</p>`;
        return;
    }
    const track = spotifyTracks[spState.currentIdx];

    const pct = spAudioEl.duration
        ? (spAudioEl.currentTime / spAudioEl.duration) * 100
        : 0;

    miniAppContent.innerHTML = `
        <form id="spSearchForm" style="display:flex; gap:0.4rem;">
            <input
                type="text"
                id="spSearchInput"
                value="${escapeHtml(spotifySearchQuery)}"
                placeholder="Buscar en las 100 canciones..."
                autocomplete="off"
                style="flex:1; background:var(--bg-elevated); color:var(--text-main); border:1px solid var(--border-color); border-radius:999px; padding:0.42rem 0.85rem; font-size:0.76rem; outline:none;"
            />
            <button type="submit" class="btn-primary" style="padding:0.4rem 0.78rem; font-size:0.75rem;">🔍</button>
        </form>

        <div style="display:flex; gap:0.32rem; flex-wrap:wrap;">
            ${[
            { label: "🎵 Todas", q: "" },
            { label: "🎸 Rock", q: "Rock" },
            { label: "💃 Latino", q: "Latino" },
            { label: "🎧 Electrónica", q: "Electrónica" }
        ].map(g => `
                <button type="button" class="yt-chip sp-genre-btn" data-sp-genre="${escapeHtml(g.q)}" style="font-size:0.68rem; padding:0.22rem 0.56rem;">${g.label}</button>
            `).join("")}
        </div>

        <div class="sp-now-playing">
            <div class="sp-cover-wrap ${spState.isPlaying ? "spinning" : ""}">
                <img class="sp-cover-img" src="${track.coverImg}" alt="Portada de ${track.title}" />
            </div>
            <div>
                <h3 style="font-size:1.02rem; color:var(--text-main);">${track.title}</h3>
                <p style="font-size:0.78rem; color:var(--text-muted);">${track.artist}</p>
            </div>
            <div style="width:100%;">
                <div class="sp-progress" id="spProgressBar" title="Toca para adelantar o retroceder">
                    <div class="sp-progress-fill" id="spBar" style="width:${pct}%;"></div>
                </div>
                <div class="sp-time-row">
                    <span id="spCurTime">${formatSeconds(spAudioEl.currentTime)}</span>
                    <span id="spDurTime">${formatSeconds(spAudioEl.duration || 0)}</span>
                </div>
            </div>
            <div class="sp-controls">
                <button id="spPrevBtn" class="sp-ctrl-btn" title="Canción anterior">⏮</button>
                <button id="spPlayBtn" class="sp-play-btn" title="Reproducir / Pausar">${spState.isPlaying ? "⏸" : "▶"}</button>
                <button id="spNextBtn" class="sp-ctrl-btn" title="Siguiente canción">⏭</button>
                <button id="spShuffleBtn" class="sp-ctrl-btn ${spotifyShuffleEnabled ? "active" : ""}" title="Reproducir canciones al azar" aria-pressed="${spotifyShuffleEnabled}">🔀</button>
            </div>
        </div>

        <div class="sp-track-list">
            ${spotifySearchResults.slice(0, spotifyVisibleCount).map(idx => {
                const t = spotifyTracks[idx];
                return `
                <button class="sp-track-row ${idx === spState.currentIdx ? "active" : ""}" data-sp-idx="${idx}" style="color:var(--text-main); text-align:left;">
                    <img class="sp-row-thumb" src="${t.coverImg}" alt="${t.title}" />
                    <div style="flex:1; min-width:0;">
                        <strong style="font-size:0.82rem; display:block; color:var(--text-main); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${t.title}</strong>
                        <span style="font-size:0.72rem; color:var(--text-muted); display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${t.artist}</span>
                    </div>
                    <span style="font-size:0.78rem; color:#1ED760; font-weight:800;">${idx === spState.currentIdx && spState.isPlaying ? "🔊" : "▶"}</span>
                </button>
            `;
            }).join("")}
            ${spotifySearchResults.length === 0 ? `<p style="text-align:center; color:var(--text-muted); padding:1rem;">No hay coincidencias en el catálogo local.</p>` : ""}
        </div>

        <button id="spLoadMoreSongsBtn" class="btn-secondary" style="width:100%; justify-content:center; padding:0.62rem; font-size:0.78rem; ${spotifySearchResults.length <= spotifyVisibleCount ? "display:none;" : ""}">
            ➕ Mostrar más canciones
        </button>
    `;

    document.getElementById("spSearchForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const q = document.getElementById("spSearchInput").value;
        searchRealSpotifySongs(q, false);
    });

    miniAppContent.querySelectorAll(".sp-genre-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            playSynthTone("tap");
            searchRealSpotifySongs(btn.getAttribute("data-sp-genre"), false);
        });
    });

    document.getElementById("spLoadMoreSongsBtn").addEventListener("click", () => {
        playSynthTone("tap");
        spotifyVisibleCount += 12;
        renderSpotifyUI();
    });

    document.getElementById("spProgressBar").addEventListener("click", (e) => {
        if (!spAudioEl.duration) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        spAudioEl.currentTime = ratio * spAudioEl.duration;
    });

    document.getElementById("spPlayBtn").addEventListener("click", () => {
        if (spState.isPlaying) {
            spAudioEl.pause();
            spState.isPlaying = false;
            syncIslandMusicState();
            renderSpotifyUI();
        } else {
            playSpotifyTrack(spState.currentIdx, true);
        }
    });

    document.getElementById("spNextBtn").addEventListener("click", () => {
        if (spotifyShuffleEnabled) playRandomSpotifyTrack();
        else playAdjacentSpotifyTrack(1);
    });

    document.getElementById("spPrevBtn").addEventListener("click", () => {
        playSynthTone("tap");
        playAdjacentSpotifyTrack(-1);
    });

    document.getElementById("spShuffleBtn").addEventListener("click", () => {
        spotifyShuffleEnabled = !spotifyShuffleEnabled;
        spotifyShuffleDeck = [];
        if (spotifyShuffleEnabled) playRandomSpotifyTrack();
        else renderSpotifyUI();
    });

    miniAppContent.querySelectorAll("[data-sp-idx]").forEach(row => {
        row.addEventListener("click", () => {
            const idx = parseInt(row.getAttribute("data-sp-idx"), 10);
            spotifyShuffleDeck = [];
            playSpotifyTrack(idx, true);
        });
    });
}

// --- WHATSAPP CHATBOT INTERACTIVO ---
const waConversationHistory = [
    {
        from: "bot",
        html: "¡Hola! 👋 Soy <strong>NE Bot</strong>, el asistente virtual de <strong>Negocios Estructurales</strong>."
    },
    {
        from: "bot",
        html: "¿En qué te puedo ayudar hoy? Puedes escribirme lo que necesites o tocar una opción rápida abajo 👇"
    }
];

function getWhatsAppBotReply(rawText) {
    const msg = rawText.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    if (/(hola|buenas|hey|que tal|saludos|buen dia|buenas tardes|buenas noches)/.test(msg)) {
        return "¡Hola! 😊 Qué gusto saludarte. Cuéntame, ¿estás buscando crear una <strong>página web</strong>, <strong>automatizar procesos</strong> o conocer nuestros <strong>precios</strong>?";
    }
    if (/(servicio|hacen|ofrecen|web|pagina|app|software|desarrollo|automatiz)/.test(msg)) {
        return "En <strong>Negocios Estructurales</strong> desarrollamos:<br>⚡ <strong>Webs y Apps a medida</strong> ultrarrápidas.<br>🤖 <strong>Automatización</strong> de reportes y flujos.<br>🎨 <strong>Interfaces modernas</strong> con modo claro/oscuro.<br>¿Cuál te llama más la atención?";
    }
    if (/(precio|costo|cuanto|vale|cotiz|presupuesto|tarifa|plan)/.test(msg)) {
        return "💰 Nuestros proyectos se adaptan al tamaño de tu empresa:<br>• <strong>Landing / Web Express:</strong> desde $450 USD.<br>• <strong>Plataforma Web a medida:</strong> desde $1.100 USD.<br>• <strong>Automatización empresarial:</strong> cotización personalizada.<br>¿Te gustaría que te muestre los folletos detallados?";
    }
    if (/(tiempo|demora|entrega|semana|dia|rapido|plazo)/.test(msg)) {
        return "⏱️ Trabajamos con entregas ágiles:<br>• Interfaces y diseño: <strong>1 a 2 semanas</strong>.<br>• Automatización: <strong>1 a 3 semanas</strong>.<br>• Aplicaciones completas: <strong>2 a 4 semanas</strong>.";
    }
    if (/(folleto|empresa|entrar|portafolio|ver|plataforma|si|claro|dale)/.test(msg)) {
        return `¡Por supuesto! 🚀 Toca el botón de abajo para entrar directo a la plataforma de <strong>Negocios Estructurales</strong> y explorar los folletos:<br><button type="button" class="btn-primary" onclick="launchNegociosEstructurales()" style="margin-top:0.5rem; padding:0.38rem 0.85rem; font-size:0.75rem;">Abrir Negocios Estructurales →</button>`;
    }
    if (/(contacto|correo|telefono|ubicacion|bogota|colombia|horario|donde)/.test(msg)) {
        return "📍 Operamos desde <strong>Bogotá, Colombia</strong> para todo el mundo.<br>🕒 Horario de atención: Lunes a Sábado de 8:00 a.m. a 7:00 p.m.<br>📧 Correo: <strong>contacto@negociosestructurales.web</strong>";
    }
    if (/(gracias|genial|excelente|perfecto|ok|vale|listo)/.test(msg)) {
        return "¡Con mucho gusto! 🙌 Si tienes otra duda sobre desarrollo web, tiempos o precios, aquí sigo conectado para ayudarte.";
    }
    if (/(quien eres|bot|eres humano|ia|inteligencia)/.test(msg)) {
        return "🤖 Soy el asistente automático de <strong>Negocios Estructurales</strong>. Estoy programado para resolver tus dudas al instante sobre nuestros servicios digitales.";
    }

    return `Entiendo lo que comentas sobre <em>"${rawText}"</em> 💡. En <strong>Negocios Estructurales</strong> podemos ayudarte con soluciones web y automatización a medida. ¿Quieres consultar <strong>servicios</strong>, <strong>precios</strong> o abrir nuestros <strong>folletos</strong>?`;
}

function renderWhatsAppUI() {
    clearAppTimers();
    miniAppBadge.textContent = "WHATSAPP";
    miniAppTitle.textContent = "NE Bot · En línea 🟢";

    miniAppContent.innerHTML = `
        <div class="wa-chat-box" id="waChatBox">
            ${waConversationHistory.map(m => `
                <div class="wa-msg ${m.from === "user" ? "outgoing" : "incoming"}">${m.html}</div>
            `).join("")}
        </div>
        <div style="display:flex; gap:0.32rem; flex-wrap:wrap; padding:0.1rem 0;">
            ${[
            { label: "💼 Servicios", text: "¿Qué servicios ofrecen?" },
            { label: "💰 Precios", text: "¿Cuáles son los precios?" },
            { label: "⏱️ Tiempos", text: "¿Cuánto tiempo demora la entrega?" },
            { label: "🚀 Ver Folletos", text: "Quiero ver los folletos" }
        ].map(q => `
                <button type="button" class="yt-chip wa-quick-chip" data-wa-q="${q.text}" style="font-size:0.68rem; padding:0.22rem 0.56rem;">${q.label}</button>
            `).join("")}
        </div>
        <form class="wa-input-row" id="waForm">
            <input type="text" id="waInput" placeholder="Escribele al bot..." autocomplete="off" />
            <button type="submit" class="wa-send-btn">➤</button>
        </form>
    `;

    const chatBox = document.getElementById("waChatBox");
    chatBox.scrollTop = chatBox.scrollHeight;

    const sendUserMessage = (text) => {
        const clean = text.trim();
        if (!clean) return;

        waConversationHistory.push({ from: "user", html: clean });
        chatBox.innerHTML += `<div class="wa-msg outgoing">${clean}</div>`;
        chatBox.scrollTop = chatBox.scrollHeight;
        playSynthTone("tap");

        const typingId = "waTypingIndicator";
        miniAppTitle.textContent = "NE Bot · escribiendo...";
        chatBox.innerHTML += `<div class="wa-msg incoming" id="${typingId}" style="opacity:0.75; font-style:italic;">Escribiendo...</div>`;
        chatBox.scrollTop = chatBox.scrollHeight;

        setTimeout(() => {
            const typingEl = document.getElementById(typingId);
            if (typingEl) typingEl.remove();
            miniAppTitle.textContent = "NE Bot · En línea 🟢";

            const reply = getWhatsAppBotReply(clean);
            waConversationHistory.push({ from: "bot", html: reply });
            if (currentAppKey === "whatsapp") {
                chatBox.innerHTML += `<div class="wa-msg incoming">${reply}</div>`;
                chatBox.scrollTop = chatBox.scrollHeight;
                playSynthTone("tap");
            }
        }, 650);
    };

    document.getElementById("waForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("waInput");
        const val = input.value;
        input.value = "";
        sendUserMessage(val);
    });

    miniAppContent.querySelectorAll(".wa-quick-chip").forEach(chip => {
        chip.addEventListener("click", () => {
            sendUserMessage(chip.getAttribute("data-wa-q"));
        });
    });
}

// --- GOOGLE / CHROME CON BUSCADOR REAL ---
let googleLastQuery = "";
let googleResultsCache = [];

const googleLocalKnowledge = [
    {
        keys: ["negocios", "estructurales", "empresa", "folletos", "ne"],
        title: "Negocios Estructurales · Plataforma Oficial",
        url: "https://negociosestructurales.web",
        snippet: "Desarrollo web a medida, automatización empresarial e interfaces modernas sin peso extra. Toca para abrir el portal interactivo.",
        action: "open_ne"
    },
    {
        keys: ["bogota", "colombia", "clima", "tiempo", "temperatura"],
        title: "Clima en Bogotá, Colombia · 21°C Parcialmente Nublado",
        url: "https://weather.google.com/bogota",
        snippet: "Temperatura actual: 21°C · Sensación térmica 20°C · Humedad 62% · Viento 11 km/h. Pronóstico ideal para programar.",
        fullText: "Bogotá D.C., capital de Colombia, presenta una temperatura agradable de 21°C con cielo parcialmente nublado, humedad relativa del 62% y vientos suaves de 11 km/h."
    },
    {
        keys: ["asp.net", "c#", "csharp", "programacion", "codigo", "web"],
        title: "ASP.NET Core & C# · Desarrollo Web Moderno",
        url: "https://learn.microsoft.com/aspnet/core",
        snippet: "Framework multiplataforma de alto rendimiento para construir aplicaciones web en la nube, APIs y sitios interactivos.",
        fullText: "ASP.NET Core es un marco de trabajo de código abierto y alto rendimiento creado por Microsoft para desarrollar aplicaciones web modernas, rápidas y escalables con C#, HTML, CSS y JavaScript."
    }
];

function renderGoogleChromeUI() {
    clearAppTimers();
    appSubView = "main";
    miniAppBadge.textContent = "GOOGLE";
    miniAppTitle.textContent = "Buscador Web";

    miniAppContent.innerHTML = `
        <div style="text-align:center; padding:0.35rem 0 0.15rem;">
            <div style="font-size:1.75rem; font-weight:900; letter-spacing:-0.03em; user-select:none;">
                <span style="color:#4285F4;">G</span><span style="color:#EA4335;">o</span><span style="color:#FBBC05;">o</span><span style="color:#4285F4;">g</span><span style="color:#34A853;">l</span><span style="color:#EA4335;">e</span>
            </div>
        </div>

        <form id="googleSearchForm" style="display:flex; gap:0.4rem;">
            <input
                type="text"
                id="googleSearchInput"
                value="${escapeHtml(googleLastQuery)}"
                placeholder="Buscar en Google (ej. Colombia, Python, Música)..."
                autocomplete="off"
                style="flex:1; background:var(--bg-elevated); color:var(--text-main); border:1px solid var(--border-color); border-radius:999px; padding:0.5rem 0.9rem; font-size:0.78rem; outline:none;"
            />
            <button type="submit" class="btn-primary" style="padding:0.45rem 0.85rem; font-size:0.78rem;">🔍</button>
        </form>

        <div style="display:flex; gap:0.32rem; flex-wrap:wrap;">
            ${[
            "Negocios Estructurales",
            "Clima en Bogotá",
            "Inteligencia Artificial",
            "Coldplay",
            "ASP.NET Core"
        ].map(term => `
                <button type="button" class="yt-chip g-quick-term" data-g-term="${term}" style="font-size:0.68rem; padding:0.22rem 0.56rem;">${term}</button>
            `).join("")}
        </div>

        <div id="googleResultsArea" style="display:flex; flex-direction:column; gap:0.65rem;">
            ${googleResultsCache.length > 0 ? renderGoogleResultsHTML(googleResultsCache) : `
                <div style="background:var(--bg-elevated); padding:1rem; border-radius:16px; border:1px solid var(--border-color); display:flex; flex-direction:column; gap:0.6rem;">
                    <span style="font-size:0.68rem; color:#9eb7d4; font-weight:800;">SITIO DESTACADO</span>
                    <h3 style="font-size:0.95rem;">Negocios Estructurales</h3>
                    <p style="font-size:0.78rem; color:var(--text-muted); line-height:1.4;">Accede directamente a la presentación empresarial con folletos interactivos o busca cualquier tema arriba.</p>
                    <button type="button" class="btn-primary" onclick="launchNegociosEstructurales()" style="align-self:flex-start; padding:0.42rem 0.9rem; font-size:0.78rem;">Entrar al portal →</button>
                </div>
            `}
        </div>
    `;

    bindGoogleResultClicks();

    document.getElementById("googleSearchForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const q = document.getElementById("googleSearchInput").value.trim();
        if (q) executeGoogleSearch(q);
    });

    miniAppContent.querySelectorAll(".g-quick-term").forEach(chip => {
        chip.addEventListener("click", () => {
            const term = chip.getAttribute("data-g-term");
            document.getElementById("googleSearchInput").value = term;
            executeGoogleSearch(term);
        });
    });
}

function renderGoogleResultsHTML(results) {
    return results.map((r, idx) => {
        const content = `
            <div style="font-size:0.68rem; color:#34A853; margin-bottom:0.15rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(r.url)}</div>
            <h4 style="font-size:0.88rem; color:#60a5fa; margin-bottom:0.25rem;">${escapeHtml(r.title)}</h4>
            <p style="font-size:0.75rem; color:var(--text-muted); line-height:1.38;">${escapeHtml(r.snippet)}</p>
        `;
        return r.external
            ? `<a class="g-result-card" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" style="background:var(--bg-elevated); padding:0.85rem; border-radius:15px; border:1px solid var(--border-color); text-decoration:none;">${content}</a>`
            : `<article class="g-result-card" data-g-idx="${idx}" style="background:var(--bg-elevated); padding:0.85rem; border-radius:15px; border:1px solid var(--border-color); cursor:pointer;">${content}</article>`;
    }).join("");
}

function bindGoogleResultClicks() {
    miniAppContent.querySelectorAll("[data-g-idx]").forEach(card => {
        card.addEventListener("click", () => {
            const idx = parseInt(card.getAttribute("data-g-idx"), 10);
            const item = googleResultsCache[idx];
            if (!item) return;

            if (item.action === "open_ne") {
                launchNegociosEstructurales();
                return;
            }

            playSynthTone("tap");
            appSubView = "detail";
            miniAppContent.innerHTML = `
                <div style="background:var(--bg-elevated); padding:1rem; border-radius:16px; border:1px solid var(--border-color); display:flex; flex-direction:column; gap:0.75rem;">
                    <span style="font-size:0.7rem; color:#34A853;">${item.url}</span>
                    <h3 style="font-size:1rem; line-height:1.3;">${item.title}</h3>
                    <p style="font-size:0.82rem; color:var(--text-main); line-height:1.55;">${item.fullText || item.snippet}</p>
                    <button type="button" id="gBackToResultsBtn" class="btn-secondary" style="align-self:flex-start; padding:0.4rem 0.85rem; font-size:0.76rem;">← Volver a resultados</button>
                </div>
            `;
            document.getElementById("gBackToResultsBtn").addEventListener("click", () => {
                playSynthTone("tap");
                renderGoogleChromeUI();
            });
        });
    });
}

async function executeGoogleSearch(query) {
    playSynthTone("tap");
    googleLastQuery = query;
    const area = document.getElementById("googleResultsArea");
    if (area) {
        area.innerHTML = `<p style="text-align:center; font-size:0.78rem; color:var(--text-muted); padding:1.2rem 0;">Buscando "${escapeHtml(query)}" en Google...</p>`;
    }

    const qNorm = normalizeCatalogText(query);
    const matches = googleLocalKnowledge.filter(item =>
        item.keys.some(k => qNorm.includes(normalizeCatalogText(k)))
    );

    const results = [...matches];

    try {
        const res = await fetch(`https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`);
        if (!res.ok) throw new Error(`DuckDuckGo respondió ${res.status}.`);
        const data = await res.json();
        const topics = (data.RelatedTopics || []).flatMap(topic => topic.Topics || [topic]);
        const apiItems = [...(data.Results || []), ...topics];
        apiItems.forEach(item => {
            if (!item.Text || !item.FirstURL) return;
            let url;
            try {
                url = new URL(item.FirstURL);
            } catch {
                return;
            }
            if (url.protocol !== "https:" && url.protocol !== "http:") return;
            if (/(^|\.)wikipedia\.org$/i.test(url.hostname)) return;
            if (results.some(existing => existing.url === url.href)) return;
            const title = item.Text.split(" - ")[0].trim();
            results.push({
                title: title || "Información relacionada",
                url: url.href,
                snippet: item.Text,
                fullText: item.Text
            });
        });
    } catch (error) {
        console.warn("La API pública de DuckDuckGo no está disponible; se mostrarán buscadores alternativos.", error);
    }

    if (googleLastQuery !== query) return;
    if (results.length < 3) {
        const alternatives = [
            { name: "Buscar más resultados en Google", url: `https://www.google.com/search?q=${encodeURIComponent(query)}` },
            { name: "Explorar resultados en Bing", url: `https://www.bing.com/search?q=${encodeURIComponent(query)}` },
            { name: "Explorar resultados en DuckDuckGo", url: `https://duckduckgo.com/?q=${encodeURIComponent(query)}` }
        ];
        alternatives.forEach(item => {
            if (results.length >= 3) return;
            if (!results.some(result => result.url === item.url)) {
                results.push({
                    title: item.name,
                    url: item.url,
                    snippet: `Abre resultados web para "${query}" en un buscador alternativo.`,
                    external: true
                });
            }
        });
    }

    googleResultsCache = results;
    if (currentAppKey === "chrome" && area) {
        area.innerHTML = renderGoogleResultsHTML(results);
        bindGoogleResultClicks();
    }
}

async function openMiniApp(appKey) {
    if (!miniAppWindow || !miniAppContent) return;
    clearAppTimers();
    playSynthTone("tap");
    currentAppKey = appKey;
    appSubView = "main";

    const namesMap = {
        youtube: "YouTube",
        spotify: "Spotify",
        instagram: "Instagram",
        whatsapp: "WhatsApp",
        calculator: "Calculadora",
        camera: "Cámara",
        clock: "Reloj",
        notes: "Notas",
        weather: "Clima",
        gallery: "Galería",
        chrome: "Google",
        settings: "Ajustes"
    };

    recentAppsHistory = recentAppsHistory.filter(r => r.key !== appKey);
    recentAppsHistory.unshift({ key: appKey, label: namesMap[appKey] || appKey });

    const appModules = {
        youtube: () => import("./youtube/index.js"),
        spotify: () => import("./spotify/index.js"),
        instagram: () => import("./instagram/index.js"),
        whatsapp: () => import("./whatsapp/index.js"),
        chrome: () => import("./chrome/index.js"),
        calculator: () => import("./calculator/index.js"),
        camera: () => import("./camera/index.js"),
        notes: () => import("./notes/index.js"),
        weather: () => import("./weather/index.js"),
        gallery: () => import("./gallery/index.js"),
        settings: () => import("./settings/index.js")
    };
    if (appModules[appKey]) {
        try {
            const app = await appModules[appKey]();
            await app.open();
        } catch (error) {
            console.error(`No se pudo cargar ${namesMap[appKey] || appKey}:`, error);
            miniAppContent.innerHTML = `<p role="alert">No se pudo cargar ${namesMap[appKey] || appKey}. Recarga la página e inténtalo otra vez.</p>`;
        }
        miniAppWindow.classList.add("open");
        miniAppWindow.setAttribute("aria-hidden", "false");
        return;
    }

    if (appKey === "youtube") {
        renderYouTubeFeed("Todos");
    } else if (appKey === "spotify") {
        renderSpotifyUI();
    } else if (appKey === "instagram") {
        import("./instagram/index.js")
            .then(app => app.open())
            .catch(error => {
                console.error("No se pudo cargar el módulo de Instagram:", error);
                miniAppContent.innerHTML = `<p role="alert">No se pudo cargar Instagram. Recarga la página e inténtalo otra vez.</p>`;
            });
    } else if (appKey === "whatsapp") {
        renderWhatsAppUI();
    } else if (appKey === "chrome") {
        renderGoogleChromeUI();
    } else if (appKey === "calculator") {
        miniAppBadge.textContent = "UTILIDAD";
        miniAppTitle.textContent = "Calculadora";
        miniAppContent.innerHTML = `
            <div class="calc-wrap">
                <div id="calcDisplay" class="calc-display">0</div>
                <div class="calc-keys">
                    <button class="calc-key" data-k="C">C</button>
                    <button class="calc-key" data-k="(">(</button>
                    <button class="calc-key" data-k=")">)</button>
                    <button class="calc-key op" data-k="/">÷</button>
                    <button class="calc-key" data-k="7">7</button>
                    <button class="calc-key" data-k="8">8</button>
                    <button class="calc-key" data-k="9">9</button>
                    <button class="calc-key op" data-k="*">×</button>
                    <button class="calc-key" data-k="4">4</button>
                    <button class="calc-key" data-k="5">5</button>
                    <button class="calc-key" data-k="6">6</button>
                    <button class="calc-key op" data-k="-">−</button>
                    <button class="calc-key" data-k="1">1</button>
                    <button class="calc-key" data-k="2">2</button>
                    <button class="calc-key" data-k="3">3</button>
                    <button class="calc-key op" data-k="+">+</button>
                    <button class="calc-key" data-k="0" style="grid-column: span 2;">0</button>
                    <button class="calc-key" data-k=".">.</button>
                    <button class="calc-key eq" data-k="=">=</button>
                </div>
            </div>
        `;
        let expr = "";
        const disp = document.getElementById("calcDisplay");
        miniAppContent.querySelectorAll(".calc-key").forEach(btn => {
            btn.addEventListener("click", () => {
                playSynthTone("tap");
                const k = btn.getAttribute("data-k");
                if (k === "C") {
                    expr = "";
                    disp.textContent = "0";
                } else if (k === "=") {
                    try {
                        const res = Function(`"use strict";return (${expr})`)();
                        expr = String(Number.isFinite(res) ? Number(res.toFixed(6)) : "Error");
                        disp.textContent = expr;
                    } catch {
                        disp.textContent = "Error";
                        expr = "";
                    }
                } else {
                    expr += k;
                    disp.textContent = expr;
                }
            });
        });
    } else if (appKey === "camera") {
        miniAppBadge.textContent = "CÁMARA";
        miniAppTitle.textContent = "Cámara Pro";
        miniAppContent.innerHTML = `
            <div class="cam-viewfinder">
                <span class="badge" id="camZoomLabel">ZOOM 1.0x · HDR</span>
                <div class="cam-focus-box">ENFOQUE NE</div>
                <div style="display:flex; flex-direction:column; align-items:center; gap:0.65rem;">
                    <div style="display:flex; gap:0.45rem;">
                        <button class="btn-secondary cam-z" data-z="0.5x" style="padding:0.26rem 0.6rem; font-size:0.72rem;">0.5x</button>
                        <button class="btn-primary cam-z" data-z="1.0x" style="padding:0.26rem 0.6rem; font-size:0.72rem;">1x</button>
                        <button class="btn-secondary cam-z" data-z="2.0x" style="padding:0.26rem 0.6rem; font-size:0.72rem;">2x</button>
                    </div>
                    <button id="takePhotoBtn" class="cam-shutter" aria-label="Tomar foto"></button>
                </div>
            </div>
        `;
        miniAppContent.querySelectorAll(".cam-z").forEach(zBtn => {
            zBtn.addEventListener("click", () => {
                document.getElementById("camZoomLabel").textContent = `ZOOM ${zBtn.getAttribute("data-z")} · HDR`;
            });
        });
        document.getElementById("takePhotoBtn").addEventListener("click", () => {
            playSynthTone("tap");
            const flash = document.getElementById("cameraFlash");
            if (flash) {
                flash.classList.remove("flash-now");
                void flash.offsetWidth;
                flash.classList.add("flash-now");
            }
            showIslandMessage("📸 Foto guardada en Galería", 2000);
        });
    } else if (appKey === "clock") {
        miniAppBadge.textContent = "TIEMPO";
        miniAppTitle.textContent = "Reloj y temporizador";
        miniAppContent.innerHTML = `
            <section class="clock-world-panel" aria-labelledby="worldClockTitle">
                <div class="clock-section-heading">
                    <div>
                        <span class="clock-eyebrow">EN ESTE MOMENTO</span>
                        <h3 id="worldClockTitle">Horas del mundo</h3>
                    </div>
                    <span class="clock-live-dot">EN VIVO</span>
                </div>
                <div class="world-clock-list">
                    ${[
            { city: "Bogotá", country: "Colombia", zone: "America/Bogota", icon: "🇨🇴" },
            { city: "Ciudad de México", country: "México", zone: "America/Mexico_City", icon: "🇲🇽" },
            { city: "Buenos Aires", country: "Argentina", zone: "America/Argentina/Buenos_Aires", icon: "🇦🇷" },
            { city: "Madrid", country: "España", zone: "Europe/Madrid", icon: "🇪🇸" },
            { city: "Tokio", country: "Japón", zone: "Asia/Tokyo", icon: "🇯🇵" }
        ].map((place, index) => `
                        <div class="world-clock-row">
                            <span class="world-clock-flag">${place.icon}</span>
                            <div class="world-clock-location"><strong>${place.city}</strong><span>${place.country}</span></div>
                            <time class="world-clock-time" id="worldClock-${index}" data-time-zone="${place.zone}">--:--</time>
                        </div>
                    `).join("")}
                </div>
            </section>

            <section class="clock-tool-card stopwatch-card" aria-label="Cronómetro">
                <div class="clock-section-heading">
                    <div><span class="clock-eyebrow">MEDICIÓN</span><h3>Cronómetro</h3></div>
                    <span class="clock-tool-icon">⏱</span>
                </div>
                <div id="swDisplay" class="stopwatch-display">00:00.0</div>
                <div class="clock-button-row">
                    <button id="swStartBtn" class="btn-primary">▶ Iniciar</button>
                    <button id="swResetBtn" class="btn-secondary">↺ Reiniciar</button>
                </div>
            </section>

            <section class="clock-tool-card timer-card" aria-label="Temporizador">
                <div class="clock-section-heading">
                    <div><span class="clock-eyebrow">CUENTA ATRÁS</span><h3>Temporizador</h3></div>
                    <span class="clock-tool-icon">⏰</span>
                </div>
                <div id="timerDisplay" class="timer-display">00:00:00</div>
                <div class="timer-inputs" aria-label="Duración del temporizador">
                    <label>Horas<input id="timerHours" type="number" min="0" max="99" step="1" value="0" inputmode="numeric"></label>
                    <span>:</span>
                    <label>Min<input id="timerMinutes" type="number" min="0" max="59" step="1" value="1" inputmode="numeric"></label>
                    <span>:</span>
                    <label>Seg<input id="timerSeconds" type="number" min="0" max="59" step="1" value="0" inputmode="numeric"></label>
                </div>
                <div class="clock-button-row">
                    <button id="timerStartBtn" class="btn-primary">▶ Iniciar temporizador</button>
                    <button id="timerResetBtn" class="btn-secondary">↺ Cancelar</button>
                </div>
                <p class="timer-tone-hint">El aviso usa el tono elegido en Ajustes.</p>
            </section>
        `;

        const updateWorldClocks = () => {
            miniAppContent.querySelectorAll("[data-time-zone]").forEach(clock => {
                clock.textContent = new Intl.DateTimeFormat("es-CO", {
                    timeZone: clock.getAttribute("data-time-zone"),
                    hour: "2-digit",
                    minute: "2-digit",
                    hourCycle: "h23"
                }).format(new Date());
            });
        };
        updateWorldClocks();
        worldClockInterval = setInterval(updateWorldClocks, 1000);

        let tenths = 0;
        let running = false;
        document.getElementById("swStartBtn").addEventListener("click", (e) => {
            running = !running;
            e.target.textContent = running ? "⏸ Pausar" : "▶ Continuar";
            if (running) {
                activeAppInterval = setInterval(() => {
                    tenths++;
                    const m = String(Math.floor(tenths / 600)).padStart(2, "0");
                    const s = String(Math.floor((tenths % 600) / 10)).padStart(2, "0");
                    const d = tenths % 10;
                    const el = document.getElementById("swDisplay");
                    if (el) el.textContent = `${m}:${s}.${d}`;
                }, 100);
            } else {
                clearInterval(activeAppInterval);
                activeAppInterval = null;
            }
        });
        document.getElementById("swResetBtn").addEventListener("click", () => {
            clearInterval(activeAppInterval);
            activeAppInterval = null;
            running = false;
            tenths = 0;
            document.getElementById("swStartBtn").textContent = "▶ Iniciar";
            document.getElementById("swDisplay").textContent = "00:00.0";
        });

        if (countdownDeadline) {
            document.getElementById("timerStartBtn").disabled = true;
            document.querySelectorAll("#timerHours, #timerMinutes, #timerSeconds").forEach(input => input.disabled = true);
            updateCountdownDisplay();
        }
        document.getElementById("timerStartBtn").addEventListener("click", () => {
            const hours = Math.floor(Math.max(0, Math.min(99, Number(document.getElementById("timerHours").value) || 0)));
            const minutes = Math.floor(Math.max(0, Math.min(59, Number(document.getElementById("timerMinutes").value) || 0)));
            const seconds = Math.floor(Math.max(0, Math.min(59, Number(document.getElementById("timerSeconds").value) || 0)));
            const duration = hours * 3600 + minutes * 60 + seconds;
            if (duration <= 0) {
                showIslandMessage("Elige una duración para iniciar", 2200);
                return;
            }

            countdownDeadline = Date.now() + duration * 1000;
            document.getElementById("timerStartBtn").disabled = true;
            document.querySelectorAll("#timerHours, #timerMinutes, #timerSeconds").forEach(input => input.disabled = true);
            updateCountdownDisplay();
            countdownInterval = setInterval(updateCountdownDisplay, 250);
        });
        document.getElementById("timerResetBtn").addEventListener("click", () => {
            clearInterval(countdownInterval);
            countdownInterval = null;
            countdownDeadline = null;
            document.getElementById("timerDisplay").textContent = "00:00:00";
            document.getElementById("timerStartBtn").disabled = false;
            document.querySelectorAll("#timerHours, #timerMinutes, #timerSeconds").forEach(input => input.disabled = false);
        });
    } else if (appKey === "notes") {
        miniAppBadge.textContent = "NOTAS";
        miniAppTitle.textContent = "Bloc Rápido";
        miniAppContent.innerHTML = `
            <textarea id="quickNoteArea" style="flex:1; width:100%; background:var(--bg-elevated); color:var(--text-main); border:1px solid var(--border-color); border-radius:16px; padding:1rem; font-family:inherit; font-size:0.88rem; resize:none; outline:none;" placeholder="Escribe tus ideas locas aquí...">${localStorage.getItem("ne-phone-note") || "• Negocios Estructurales en ASP.NET Core C#\n• Sin base de datos, pura creatividad 🚀"}</textarea>
        `;
        document.getElementById("quickNoteArea").addEventListener("input", (e) => {
            localStorage.setItem("ne-phone-note", e.target.value);
        });
    } else if (appKey === "weather") {
        miniAppBadge.textContent = "CLIMA";
        miniAppTitle.textContent = "Bogotá · Pronóstico";
        miniAppContent.innerHTML = `
            <div style="background:linear-gradient(135deg, #0284c7, #6366f1); color:#fff; border-radius:20px; padding:1.4rem; text-align:center;">
                <span style="font-size:2.9rem;">⛅</span>
                <h2 style="font-size:2.5rem; font-weight:900;">21°C</h2>
                <p>Parcialmente nublado · Ideal para programar</p>
            </div>
        `;
    } else if (appKey === "gallery") {
        miniAppBadge.textContent = "FOTOS";
        miniAppTitle.textContent = "Galería NE";
        miniAppContent.innerHTML = `
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem;">
                <div style="height:125px; border-radius:16px; background:#0b0c0e; border:1px solid #9eb7d4; display:grid; place-items:center; color:#f2f2ee; font-weight:800;">LOGO NE</div>
                <div style="height:125px; border-radius:16px; background:linear-gradient(135deg,#3b82f6,#8b5cf6); display:grid; place-items:center; color:#fff; font-weight:800;">UI DARK</div>
                <div style="height:125px; border-radius:16px; background:linear-gradient(135deg,#10b981,#0284c7); display:grid; place-items:center; color:#fff; font-weight:800;">C# CORE</div>
                <div style="height:125px; border-radius:16px; background:linear-gradient(135deg,#f59e0b,#ef4444); display:grid; place-items:center; color:#fff; font-weight:800;">STUDIO</div>
            </div>
        `;
    } else if (appKey === "settings") {
        miniAppBadge.textContent = "SISTEMA";
        miniAppTitle.textContent = "Ajustes";
        const isDark = getCurrentTheme() === "dark";
        const selectedRingtone = getPhoneRingtone();
        miniAppContent.innerHTML = `
            <div class="settings-row">
                <div>
                    <strong>Apariencia</strong>
                    <p>Claro / Oscuro</p>
                </div>
                <button id="appThemeSwitch" class="btn-primary settings-action">
                    ${isDark ? "☀️ Claro" : "🌙 Oscuro"}
                </button>
            </div>
            <div class="settings-row">
                <div>
                    <strong>Sonidos de sistema</strong>
                    <p>Efectos táctiles</p>
                </div>
                <button id="appSoundSwitch" class="btn-secondary settings-action">
                    ${soundEnabled ? "🔊 Activo" : "🔇 Mudo"}
                </button>
            </div>
            <section class="settings-ringtone">
                <div>
                    <strong>Tono del celular y temporizador</strong>
                    <p>El mismo tono sonará al terminar la cuenta atrás.</p>
                </div>
                <div class="settings-ringtone-controls">
                    <select id="appRingtoneSelect" aria-label="Tono del celular">
                        <option value="classic" ${selectedRingtone === "classic" ? "selected" : ""}>Clásico</option>
                        <option value="digital" ${selectedRingtone === "digital" ? "selected" : ""}>Digital</option>
                        <option value="gentle" ${selectedRingtone === "gentle" ? "selected" : ""}>Suave</option>
                    </select>
                    <button id="appRingtonePreview" class="btn-secondary">▶ Probar tono</button>
                </div>
            </section>
        `;
        document.getElementById("appThemeSwitch").addEventListener("click", (e) => {
            const next = getCurrentTheme() === "dark" ? "light" : "dark";
            applyTheme(next);
            e.target.textContent = next === "dark" ? "☀️ Claro" : "🌙 Oscuro";
        });
        document.getElementById("appSoundSwitch").addEventListener("click", (e) => {
            soundEnabled = !soundEnabled;
            e.target.textContent = soundEnabled ? "🔊 Activo" : "🔇 Mudo";
        });
        document.getElementById("appRingtoneSelect").addEventListener("change", (e) => {
            localStorage.setItem("ne-phone-ringtone", e.target.value);
            playSynthTone("ring");
        });
        document.getElementById("appRingtonePreview").addEventListener("click", () => playSynthTone("ring"));
    }

    miniAppWindow.classList.add("open");
    miniAppWindow.setAttribute("aria-hidden", "false");
}

document.querySelectorAll(".open-mini-app").forEach(btn => {
    btn.addEventListener("click", () => {
        openMiniApp(btn.getAttribute("data-app"));
    });
});
