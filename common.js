// QIYUT Nexus Core System V2.0 - Shared Core Layout & State Controller
// This script automatically injects the Sidebar, Topbar, Background Glows, Toasts, 
// and Maintenance Barrier to ensure unified design across all pages.

// --- 1. SESSION PROTECTION GUARD ---
const pathname = window.location.pathname.toLowerCase();
if (!pathname.includes('login.html')) {
    const session = sessionStorage.getItem('nexus_session') || localStorage.getItem('nexus_session');
    if (!session) {
        window.location.href = "login.html";
    }
}

// --- 2. LOCALSTORAGE DATABASE INITIALIZATION ---
const DEFAULT_CUSTOMERS = [
    { name: "Serhildan Yakut", email: "serhildan@qiyut.com", volume: 485200, role: "Enterprise", status: "active", ip: "192.168.1.42", date: "12.04.2026" },
    { name: "Asya Demir", email: "asya.demir@example.com", volume: 95600, role: "Partner", status: "active", ip: "84.22.190.11", date: "22.05.2026" },
    { name: "Barış Kaya", email: "baris.kaya@test.net", volume: 12400, role: "Client", status: "suspended", ip: "176.54.99.231", date: "03.06.2026" },
    { name: "Ebru Yılmaz", email: "ebru@yilmazholding.com", volume: 235900, role: "Enterprise", status: "active", ip: "95.42.13.88", date: "18.06.2026" },
    { name: "Can Yılmaz", email: "can.yilmaz@global.co", volume: 64200, role: "Client", status: "pending", ip: "193.22.42.10", date: "25.06.2026" },
    { name: "Merve Avcı", email: "merve.avci@yandex.com", volume: 341000, role: "Partner", status: "active", ip: "109.43.22.19", date: "26.06.2026" }
];

const DEFAULT_API_KEYS = [
    { label: "Production Backend Key", token: "nx_live_c13bf92a543940be6a89c72e", scope: "Full-Admin", status: "active", date: "27.06.2026" },
    { label: "CRM Integration Hub", token: "nx_live_58c2810aee491bb40f82df91", scope: "Read-Only", status: "active", date: "27.06.2026" }
];

const DEFAULT_WEBHOOKS = [
    { url: "https://api.qiyut.com/v1/event-handler", event: "user.suspended", status: "Active", latency: "14ms" }
];

const DEFAULT_SETTINGS = {
    theme: "cyan",
    maintenanceMode: false,
    refreshRate: "5000",
    securityLevel: "Strict",
    soundFX: true,
    voiceSpeech: true
};

const DEFAULT_NOTIFICATIONS = [
    { title: "Yeni kurumsal müşteri eklendi", desc: "Serhildan Yakut hesabı aktifleştirildi.", time: "2 dakika önce", type: "success" },
    { title: "Veritabanı otomatik yedekleme", desc: "Nexus-DB cluster yedekleme tamamlandı.", time: "15 dakika önce", type: "info" },
    { title: "Port 443 üzerinde yüksek ping", desc: "Sunucu ağ yükü artış gösteriyor.", time: "1 saat önce", type: "warning" }
];

const DEFAULT_BACKUPS = [
    { filename: "nexus_db_backup_20260626.sql", size: "485 MB", hash: "sha256:8f4b1d03c7ea...", date: "26.06.2026 04:00" },
    { filename: "nexus_db_backup_20260625.sql", size: "481 MB", hash: "sha256:d12c8a14b539...", date: "25.06.2026 04:00" }
];

const DEFAULT_TICKETS = [
    { id: "tkt_01", name: "Asya Demir", subject: "API Limit Aşımı Hatası", messages: [
        { sender: "client", text: "Merhaba, CRM webhook API anahtarımız dün geceden beri 429 rate limit hatası veriyor. Limiti artırabilir misiniz?", time: "Dün 18:42" }
    ], status: "open", date: "Dün" },
    { id: "tkt_02", name: "Barış Kaya", subject: "Giriş Yetkisi Kısıtlaması", messages: [
        { sender: "client", text: "Hesabım askıya alınmış görünüyor, giriş yapamıyorum. Bilgi alabilir miyim?", time: "Bugün 09:15" }
    ], status: "open", date: "Bugün" }
];

const DEFAULT_THREATS = [
    { ip: "45.22.90.11", type: "SQL Injection Attempt", target: "/api/v1/customers", score: 94, status: "Alert", time: "5 dk önce" },
    { ip: "185.32.190.4", type: "Auth Brute-Force Attack", target: "/login.html", score: 87, status: "Alert", time: "12 dk önce" }
];

const DEFAULT_BLACKLIST = [
    { ip: "91.220.10.8", reason: "DDoS Flood Attack", date: "26.06.2026" }
];

function initDB() {
    if (!localStorage.getItem('nexus_customers')) localStorage.setItem('nexus_customers', JSON.stringify(DEFAULT_CUSTOMERS));
    if (!localStorage.getItem('nexus_api_keys')) localStorage.setItem('nexus_api_keys', JSON.stringify(DEFAULT_API_KEYS));
    if (!localStorage.getItem('nexus_webhooks')) localStorage.setItem('nexus_webhooks', JSON.stringify(DEFAULT_WEBHOOKS));
    if (!localStorage.getItem('nexus_settings')) localStorage.setItem('nexus_settings', JSON.stringify(DEFAULT_SETTINGS));
    if (!localStorage.getItem('nexus_notifications')) localStorage.setItem('nexus_notifications', JSON.stringify(DEFAULT_NOTIFICATIONS));
    if (!localStorage.getItem('nexus_backups')) localStorage.setItem('nexus_backups', JSON.stringify(DEFAULT_BACKUPS));
    if (!localStorage.getItem('nexus_tickets')) localStorage.setItem('nexus_tickets', JSON.stringify(DEFAULT_TICKETS));
    if (!localStorage.getItem('nexus_threats')) localStorage.setItem('nexus_threats', JSON.stringify(DEFAULT_THREATS));
    if (!localStorage.getItem('nexus_blacklist')) localStorage.setItem('nexus_blacklist', JSON.stringify(DEFAULT_BLACKLIST));
}
initDB();


function getDB(key) {
    return JSON.parse(localStorage.getItem(key));
}

function saveDB(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// --- 3. DYNAMIC DESIGN SYSTEM THEMES PRESETS ---
const themePresets = {
    cyan: { color: '#00f2fe', glow: 'rgba(0, 242, 254, 0.4)', soft: 'rgba(0, 242, 254, 0.08)', bg: '#090e17' },
    purple: { color: '#fbbf24', glow: 'rgba(251, 191, 36, 0.4)', soft: 'rgba(251, 191, 36, 0.08)', bg: '#050508' },
    pink: { color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.4)', soft: 'rgba(56, 189, 248, 0.08)', bg: '#07111e' },
    green: { color: '#22c55e', glow: 'rgba(34, 197, 94, 0.4)', soft: 'rgba(34, 197, 94, 0.08)', bg: '#000000' }
};


function applyThemeAccent(colorName) {
    const root = document.documentElement;
    const config = themePresets[colorName] || themePresets.cyan;
    root.style.setProperty('--accent-color', config.color);
    root.style.setProperty('--accent-glow', config.glow);
    root.style.setProperty('--accent-glow-soft', config.soft);
    root.style.setProperty('--bg-color', config.bg);
    document.body.style.backgroundColor = config.bg;
}

// --- 4. WEB AUDIO SYNTH & TEXT-TO-SPEECH (TTS) ENGINES ---
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playSynthSound(type) {
    const settings = getDB('nexus_settings');
    if (!settings || !settings.soundFX) return;
    
    try {
        if (!audioCtx) audioCtx = new AudioContext();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        const now = audioCtx.currentTime;
        
        if (type === 'click') {
            osc.frequency.setValueAtTime(800, now);
            osc.frequency.exponentialRampToValueAtTime(1400, now + 0.06);
            gain.gain.setValueAtTime(0.05, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
            osc.start(now);
            osc.stop(now + 0.06);
        } else if (type === 'success') {
            osc.frequency.setValueAtTime(523.25, now); // C5
            osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
            osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
            osc.frequency.setValueAtTime(1046.50, now + 0.24); // C6
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
            osc.start(now);
            osc.stop(now + 0.4);
        } else if (type === 'warning') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(380, now);
            osc.frequency.linearRampToValueAtTime(180, now + 0.4);
            gain.gain.setValueAtTime(0.06, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
            osc.start(now);
            osc.stop(now + 0.4);
        } else if (type === 'error') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(150, now);
            osc.frequency.setValueAtTime(90, now + 0.15);
            osc.frequency.setValueAtTime(150, now + 0.3);
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
            osc.start(now);
            osc.stop(now + 0.45);
        }
    } catch(err) {
        console.error("Synthesizer error:", err);
    }
}

function speakSystem(text) {
    const settings = getDB('nexus_settings');
    if (!settings || !settings.voiceSpeech) return;
    
    try {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'tr-TR';
            utterance.rate = 1.05;
            window.speechSynthesis.speak(utterance);
        }
    } catch(err) {
        console.error("Speech Synthesis error:", err);
    }
}

// --- 5. TOAST ENGINE INTEGRATED WITH SYNTH ---
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast-item flex items-center gap-3 py-3.5 px-4 rounded-xl border border-white/5 text-xs font-semibold max-w-sm`;
    
    let icon = 'info';
    let iconColor = 'text-accent';
    if (type === 'success') { icon = 'check-circle'; iconColor = 'text-emerald-400'; playSynthSound('success'); }
    else if (type === 'warning') { icon = 'alert-triangle'; iconColor = 'text-amber-400'; playSynthSound('warning'); }
    else if (type === 'error') { icon = 'shield-alert'; iconColor = 'text-rose-500'; playSynthSound('error'); }
    else { playSynthSound('click'); }

    toast.innerHTML = `
        <div class="${iconColor} flex-shrink-0">
            <i data-lucide="${icon}" class="w-4 h-4"></i>
        </div>
        <span class="text-slate-200">${message}</span>
    `;
    
    container.appendChild(toast);
    lucide.createIcons();

    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => { toast.remove(); }, 300);
    }, 3000);
}

// --- 6. DYNAMIC DOM LAYOUT GENERATION ---
function buildLayout() {
    if (pathname.includes('login.html')) return;

    const body = document.body;
    const originalContent = body.innerHTML;
    body.innerHTML = '';

    const orbs = `
        <div class="ambient-glow-1"></div>
        <div class="ambient-glow-2"></div>
        <div class="ambient-glow-3"></div>
    `;
    body.insertAdjacentHTML('beforeend', orbs);

    const toasts = `<div id="toast-container" class="toast-container"></div>`;
    body.insertAdjacentHTML('beforeend', toasts);

    const maintenance = `
        <div id="maintenance-overlay" class="hidden fixed inset-0 z-50 maintenance-overlay flex flex-col items-center justify-center p-6 backdrop-blur-md">
            <div class="glass-panel p-8 rounded-3xl border border-rose-500/20 max-w-md w-full text-center flex flex-col gap-5 shadow-[0_0_50px_rgba(239,68,68,0.15)]">
                <div class="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mx-auto animate-pulse">
                    <i data-lucide="shield-alert" class="w-8 h-8"></i>
                </div>
                <div>
                    <h3 class="text-xl font-black text-rose-400 tracking-wide">SİSTEM BAKIM MODUNDA</h3>
                    <p class="text-xs text-slate-400 mt-2 font-semibold">Nexus Core V2.0 sistem yöneticisi tarafından geçici olarak dış trafiğe kapatıldı.</p>
                </div>
                <div class="p-3 bg-rose-950/20 border border-rose-500/10 rounded-xl font-mono text-[10px] text-rose-300">
                    STATUS_CODE: 503_MAINTENANCE_ACTIVE
                </div>
                <button onclick="disableMaintenanceMode()" class="w-full py-2.5 rounded-xl bg-rose-500 text-[#090e17] text-xs font-bold hover:bg-rose-400 transition-colors">
                    Bakım Modunu Devre Dışı Bırak
                </button>
            </div>
        </div>
    `;
    body.insertAdjacentHTML('beforeend', maintenance);

    const hamburger = `
        <div class="lg:hidden fixed top-5 left-5 z-40">
            <button id="mobile-sidebar-toggle" class="p-2.5 rounded-lg glass-panel text-slate-200 hover:text-accent focus:outline-none transition-colors border border-white/5">
                <i data-lucide="menu" class="w-6 h-6"></i>
            </button>
        </div>
    `;
    body.insertAdjacentHTML('beforeend', hamburger);

    // Sidebar
    const sidebar = `
        <aside id="sidebar" class="fixed inset-y-0 left-0 z-35 w-[280px] glass-panel p-6 flex flex-col justify-between border-r border-white/5 transition-transform duration-300 -translate-x-full lg:translate-x-0">
            <div class="flex flex-col gap-7">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-tr from-[var(--accent-color)] to-purple-500 p-[1px] shadow-[0_0_15px_var(--accent-glow)]">
                        <div class="w-full h-full bg-navy-950 rounded-[7px] flex items-center justify-center">
                            <i data-lucide="cpu" class="w-5 h-5 text-accent animate-pulse"></i>
                        </div>
                    </div>
                    <div>
                        <h1 class="text-xl font-extrabold tracking-wider text-gradient-accent">NEXUS</h1>
                        <p class="text-[9px] font-bold text-slate-400 tracking-[0.25em]">CORE SYSTEM V2.0</p>
                    </div>
                </div>
                <nav class="flex flex-col gap-2">
                    <a href="index.html" id="nav-index" class="flex items-center gap-3.5 py-3 px-4 rounded-xl text-slate-400 text-sm font-semibold tracking-wide transition-all duration-300 hover:text-white group">
                        <i data-lucide="layout-dashboard" class="w-4 h-4 transition-transform duration-300 group-hover:scale-110"></i>
                        <span>Genel Bakış</span>
                    </a>
                    <a href="musteriler.html" id="nav-musteriler" class="flex items-center gap-3.5 py-3 px-4 rounded-xl text-slate-400 text-sm font-semibold tracking-wide transition-all duration-300 hover:text-white group">
                        <i data-lucide="users" class="w-4 h-4 transition-transform duration-300 group-hover:scale-110"></i>
                        <span>Müşteri Yönetimi</span>
                    </a>
                    <a href="api.html" id="nav-api" class="flex items-center gap-3.5 py-3 px-4 rounded-xl text-slate-400 text-sm font-semibold tracking-wide transition-all duration-300 hover:text-white group">
                        <i data-lucide="key-round" class="w-4 h-4 transition-transform duration-300 group-hover:scale-110"></i>
                        <span>Geliştirici & API</span>
                    </a>
                    <a href="gorevler.html" id="nav-gorevler" class="flex items-center gap-3.5 py-3 px-4 rounded-xl text-slate-400 text-sm font-semibold tracking-wide transition-all duration-300 hover:text-white group">
                        <i data-lucide="terminal" class="w-4 h-4 transition-transform duration-300 group-hover:scale-110"></i>
                        <span>Sistem Görevleri</span>
                    </a>
                    <a href="ayarlar.html" id="nav-ayarlar" class="flex items-center gap-3.5 py-3 px-4 rounded-xl text-slate-400 text-sm font-semibold tracking-wide transition-all duration-300 hover:text-white group">
                        <i data-lucide="sliders-horizontal" class="w-4 h-4 transition-transform duration-300 group-hover:scale-110"></i>
                        <span>Sistem Ayarları</span>
                    </a>
                </nav>
            </div>
            <div class="glass-card p-4 rounded-2xl flex items-center gap-3 border border-white/5 relative group hover:border-white/10">
                <div class="w-11 h-11 rounded-full bg-gradient-to-tr from-[var(--accent-color)] via-purple-600 to-purple-400 p-[2px] flex items-center justify-center shadow-[0_0_15px_var(--accent-glow-soft)]">
                    <div class="w-full h-full bg-[#0b0f19] rounded-full flex items-center justify-center text-xs font-bold text-white">SY</div>
                </div>
                <div class="flex-1 min-w-0">
                    <p class="text-sm font-bold text-slate-100 truncate group-hover:text-accent transition-colors">Serhildan Yakut</p>
                    <p class="text-[10px] font-semibold text-accent tracking-wider font-mono">Full-Stack Admin</p>
                </div>
                <button onclick="handleLogout()" class="text-slate-400 hover:text-rose-500 transition-colors" title="Çıkış Yap">
                    <i data-lucide="log-out" class="w-4 h-4"></i>
                </button>
            </div>
        </aside>
    `;
    body.insertAdjacentHTML('beforeend', sidebar);

    // Setup Header Topbar
    let pageTitle = "Sistem Monitörü";
    let pageSub = "Gerçek zamanlı sunucu ve finans verileri akıyor.";
    
    if (pathname.includes("musteriler")) {
        pageTitle = "Müşteri Yönetimi";
        pageSub = "Sistem üzerinde kayıtlı tüm işlem yapan kullanıcıların listesi.";
    } else if (pathname.includes("api")) {
        pageTitle = "Geliştirici Portal & API";
        pageSub = "Uç nokta entegrasyon ayarları, webhooklar ve güvenli anahtar kasası.";
    } else if (pathname.includes("gorevler")) {
        pageTitle = "Sistem Görevleri & Logs";
        pageSub = "Veritabanı bakımı, Redis bellek boşaltımı ve canlı audit logları.";
    } else if (pathname.includes("ayarlar")) {
        pageTitle = "Sistem Ayarları";
        pageSub = "Global bakım modu, şablon temaları ve metrik telemetry konfigürasyonları.";
    }

    const wrapper = document.createElement('main');
    wrapper.className = "flex-1 min-h-screen overflow-y-auto px-4 lg:px-8 py-6 lg:pl-[304px] z-10 flex flex-col gap-6";
    
    const topbar = `
        <header class="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-14 lg:pt-0 pb-4 border-b border-white/5">
            <div>
                <h2 class="text-2xl lg:text-3xl font-extrabold tracking-tight">${pageTitle}</h2>
                <p class="text-xs lg:text-sm text-slate-400 mt-1 font-medium">${pageSub}</p>
            </div>
            <div class="flex items-center gap-4">
                <div class="relative w-full md:w-[240px] group">
                    <input type="text" id="global-search" placeholder="Sistemde ara..." 
                           class="w-full bg-[#0c1220]/60 text-slate-200 pl-10 pr-4 py-2 rounded-xl border border-white/5 outline-none backdrop-blur-md transition-all duration-300 focus:border-accent focus:ring-1 focus:ring-accent/30 text-xs">
                    <i data-lucide="search" class="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-3.5 group-focus-within:text-accent transition-colors"></i>
                </div>
                <div class="hidden sm:flex items-center gap-2 glass-card py-2 px-3 rounded-xl border border-white/5 text-[11px] font-bold text-slate-300">
                    <i data-lucide="clock" class="w-3.5 h-3.5 text-accent animate-spin-slow"></i>
                    <span id="system-clock">00:00:00</span>
                </div>
                <div class="relative">
                    <button id="bell-btn" class="w-9 h-9 glass-card rounded-xl flex items-center justify-center border border-white/5 hover:border-white/20 transition-all text-slate-300 hover:text-rose-400">
                        <i data-lucide="bell" class="w-4.5 h-4.5"></i>
                        <span id="unread-dot" class="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border border-[#090e17]"></span>
                    </button>
                    <div id="bell-dropdown" class="hidden absolute right-0 mt-3 w-80 glass-panel rounded-2xl border border-white/10 shadow-2xl p-4 z-50 flex flex-col gap-3">
                        <div class="flex items-center justify-between border-b border-white/5 pb-2">
                            <h4 class="text-xs font-bold text-slate-100">Sistem Bildirimleri</h4>
                            <button onclick="clearNotifications()" class="text-[10px] text-accent hover:underline font-semibold">Temizle</button>
                        </div>
                        <div id="notification-list" class="flex flex-col gap-2 max-h-60 overflow-y-auto pr-1"></div>
                    </div>
                </div>
            </div>
        </header>
    `;
    
    wrapper.innerHTML = topbar;

    const innerContainer = document.createElement('div');
    innerContainer.id = "page-main-container";
    innerContainer.className = "flex flex-col gap-6";
    innerContainer.innerHTML = originalContent;
    
    wrapper.appendChild(innerContainer);
    body.appendChild(wrapper);
}

// --- 7. INITIALIZE GLOBAL WIDGETS ---
function initWidgets() {
    if (pathname.includes('login.html')) return;

    const settings = getDB('nexus_settings');
    applyThemeAccent(settings.theme);

    // Apply Active Nav
    document.querySelectorAll('nav a').forEach(link => {
        link.className = link.className.replace('nav-active', '').replace('text-accent', '');
        link.classList.add('text-slate-400');
    });

    let currentNavId = 'nav-index';
    if (pathname.includes("musteriler")) currentNavId = 'nav-musteriler';
    else if (pathname.includes("api")) currentNavId = 'nav-api';
    else if (pathname.includes("gorevler")) currentNavId = 'nav-gorevler';
    else if (pathname.includes("ayarlar")) currentNavId = 'nav-ayarlar';

    const activeLink = document.getElementById(currentNavId);
    if (activeLink) {
        activeLink.classList.add('nav-active');
        activeLink.classList.remove('text-slate-400');
    }

    // Dynamic Clock Widget (UTC+3)
    function updateClock() {
        const clockEl = document.getElementById('system-clock');
        if (!clockEl) return;
        const now = new Date();
        const options = { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
        clockEl.textContent = new Intl.DateTimeFormat('tr-TR', options).format(now);
    }
    setInterval(updateClock, 1000);
    updateClock();

    // Add audio playbacks to clicks
    document.querySelectorAll('nav a, button, select, input[type="checkbox"]').forEach(el => {
        el.addEventListener('click', () => { playSynthSound('click'); });
    });

    // Notifications Dropdown
    const bellBtn = document.getElementById('bell-btn');
    const bellDropdown = document.getElementById('bell-dropdown');
    if (bellBtn && bellDropdown) {
        bellBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            bellDropdown.classList.toggle('hidden');
        });
        document.addEventListener('click', () => {
            bellDropdown.classList.add('hidden');
        });
        bellDropdown.addEventListener('click', (e) => e.stopPropagation());
    }

    renderNotifications();

    if (settings.maintenanceMode) {
        document.getElementById('maintenance-overlay').classList.remove('hidden');
    }

    const searchInput = document.getElementById('global-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            if (!window.location.pathname.includes("musteriler.html") && e.target.value.length > 0) {
                sessionStorage.setItem('search_query', e.target.value);
                window.location.href = "musteriler.html";
            }
        });
    }

    const mobileToggle = document.getElementById('mobile-sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    let sidebarOpen = false;
    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebarOpen = !sidebarOpen;
            if (sidebarOpen) sidebar.classList.remove('-translate-x-full');
            else sidebar.classList.add('-translate-x-full');
        });
        document.addEventListener('click', (e) => {
            if (window.innerWidth < 1024 && sidebarOpen && !sidebar.contains(e.target) && !mobileToggle.contains(e.target)) {
                sidebarOpen = false;
                sidebar.classList.add('-translate-x-full');
            }
        });
    }
}

function renderNotifications() {
    const listEl = document.getElementById('notification-list');
    const dot = document.getElementById('unread-dot');
    if (!listEl || !dot) return;

    const list = getDB('nexus_notifications');
    listEl.innerHTML = '';

    if (list.length === 0) {
        listEl.innerHTML = `<p class="text-[10px] text-slate-500 text-center py-4 font-semibold">Yeni bildirim bulunmuyor.</p>`;
        dot.classList.add('hidden');
        return;
    }
    dot.classList.remove('hidden');

    list.forEach(n => {
        const div = document.createElement('div');
        div.className = 'p-3 rounded-xl bg-white/[0.01] border border-white/5 hover:bg-white/[0.03] transition-colors flex items-start gap-3.5';
        div.innerHTML = `
            <div class="w-1.5 h-1.5 mt-2 rounded-full ${n.type === 'warning' ? 'bg-amber-400 shadow-[0_0_6px_#f59e0b]' : n.type === 'error' ? 'bg-rose-500 shadow-[0_0_6px_#ef4444]' : 'bg-accent shadow-[0_0_6px_var(--accent-color)]'}"></div>
            <div class="flex-1 text-xs">
                <p class="text-slate-200 font-bold">${n.title}</p>
                <p class="text-[10px] text-slate-400 mt-0.5 leading-relaxed">${n.desc}</p>
                <span class="text-[9px] text-slate-500 font-bold block mt-1">${n.time}</span>
            </div>
        `;
        listEl.appendChild(div);
    });
}

function clearNotifications() {
    saveDB('nexus_notifications', []);
    renderNotifications();
    showToast("Tüm bildirimler temizlendi.", "info");
}

function pushNotification(title, desc, type = 'success') {
    const list = getDB('nexus_notifications');
    list.unshift({ title, desc, time: "Şimdi", type });
    saveDB('nexus_notifications', list);
    renderNotifications();
    
    // Narrate notifications out loud if active
    let spokenText = `Sistem uyarısı: ${title}. ${desc}`;
    speakSystem(spokenText);
}

function disableMaintenanceMode() {
    const settings = getDB('nexus_settings');
    settings.maintenanceMode = false;
    saveDB('nexus_settings', settings);
    document.getElementById('maintenance-overlay').classList.add('hidden');
    
    const checkbox = document.getElementById('setting-maintenance-mode');
    if (checkbox) checkbox.checked = false;

    showToast("Sistem bakım modu devre dışı bırakıldı.", "success");
    speakSystem("Sistem bakım modu devre dışı bırakıldı. Sunucu giriş kapıları açıldı.");
}

function handleLogout() {
    sessionStorage.removeItem('nexus_session');
    localStorage.removeItem('nexus_session');
    window.location.href = "login.html";
}

// Assemble on load
buildLayout();
initWidgets();
lucide.createIcons();
