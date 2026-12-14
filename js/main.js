/* ============================================
   InfiNet (I/NET) — Interactive Script
   Dynamic Server Polling & Visual Effects
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initDirectory();
    initNavbar();
    initCosmeticsShowcase();

    fetchServerStatus();
    fetchTeam();

    // Auto-refresh server status & staff list every 10 seconds
    setInterval(fetchServerStatus, 10000);
    setInterval(fetchTeam, 10000);
});

/* --- Navbar Dynamics --- */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active section indicator
        const sections = document.querySelectorAll('section[id]');
        let current = '';

        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === '#' + current) {
                item.classList.add('active');
            }
        });
    });

    // Mobile Toggle
    if (toggle && links) {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            toggle.setAttribute('aria-expanded', links.classList.toggle('open'));
        });

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                toggle.classList.remove('active');
                links.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }
}

/* --- Copy IP Address --- */
function copyIP(ip) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(ip).then(showToast).catch(() => fallbackCopy(ip));
    } else {
        fallbackCopy(ip);
    }
}

function fallbackCopy(ip) {
    const ta = document.createElement('textarea');
    ta.value = ip;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
        if (document.execCommand('copy')) showToast();
        else window.prompt('Скопируй адрес сервера', ip);
    } catch (err) {
        window.prompt('Скопируй адрес сервера', ip);
    }
    document.body.removeChild(ta);
}

function showToast() {
    const notice = document.querySelector('#copyNotice');
    if (!document.querySelector('#picker').open) return showToastMsg('Адрес сервера скопирован');
    notice.textContent = 'Адрес скопирован';
    clearTimeout(notice.timer);
    notice.timer = setTimeout(() => notice.textContent = '', 2000);
}

/* --- Auto-detect and Fetch InfiNet Servers --- */
async function fetchServerStatus() {
    let infinetList = [];

    // 1. Try our high-speed VPS API first
    try {
        const resp = await fetch(`${API_BASE}/servers`, { cache: 'no-store', signal: AbortSignal.timeout(3000) });
        if (resp.ok) {
            const data = await resp.json();
            if (data.servers && Array.isArray(data.servers) && data.servers.length > 0) {
                infinetList = data.servers;
            }
        }
    } catch (e) {
        console.warn('API /servers fetch error, falling back to master:', e);
    }

    // 2. Fallback to DDNet Master Servers if API didn't return servers
    if (infinetList.length === 0) {
        const endpoints = [
            'https://master1.ddnet.org/ddnet/15/servers.json',
            'https://master2.ddnet.org/ddnet/15/servers.json'
        ];

        for (const url of endpoints) {
            try {
                const resp = await fetch(url, { signal: AbortSignal.timeout(3000) });
                if (resp.ok) {
                    const data = await resp.json();
                    const allServers = data.servers || [];

                    // Filter all servers with 'infinet' in their name
                    const matched = allServers.filter(s =>
                        (s.info?.name || '').toLowerCase().includes('infinet')
                    );

                    infinetList = matched.map(srv => {
                        const name = srv.info?.name || 'InfiNet Server';
                        const lower = name.toLowerCase();
                        let cat = 'block';
                        if (lower.includes('train')) cat = 'train';
                        else if (lower.includes('fng')) cat = 'fng';
                        else if (lower.includes('kog') || lower.includes('gores')) cat = 'kog';
                        else if (lower.includes('block')) cat = 'block';

                        // Extract IPv4 and port
                        let ip = '82.148.243.178';
                        let port = 25555;
                        const addrs = srv.addresses || [];
                        for (const addr of addrs) {
                            const m = addr.match(/^(?:tw-0\.[67]\+udp:\/\/)?(\d+\.\d+\.\d+\.\d+):(\d+)$/);
                            if (m) {
                                ip = m[1];
                                port = parseInt(m[2], 10);
                                break;
                            }
                        }

                        const clients = srv.info?.clients || [];
                        const playerNames = clients.map(c => c.name || '').filter(Boolean);

                        return {
                            name: name,
                            ip: ip,
                            port: port,
                            map: srv.info?.map?.name || 'Unknown',
                            category: cat,
                            online: true,
                            players: clients.length,
                            max_players: srv.info?.max_clients || 64,
                            player_list: playerNames
                        };
                    });

                    if (infinetList.length > 0) break;
                }
            } catch (err) {
                console.warn(`Failed to fetch from ${url}:`, err);
            }
        }
    }

    // 2.5 Sort servers logically: Block -> KoG (I, II, III...) -> Train -> FNG (I, II...)
    const catPriority = { 'block': 1, 'kog': 2, 'train': 3, 'fng': 4 };
    const romanMap = { 'I': 1, 'II': 2, 'III': 3, 'IV': 4, 'V': 5, 'VI': 6 };
    function getServerNum(name) {
        const m = (name || '').match(/\|\s*([IVXLCDM]+)\s*\|/i);
        return m ? (romanMap[m[1].toUpperCase()] || 99) : 99;
    }

    infinetList.sort((a, b) => {
        const catA = catPriority[a.category] || 99;
        const catB = catPriority[b.category] || 99;
        if (catA !== catB) return catA - catB;
        const numA = getServerNum(a.name);
        const numB = getServerNum(b.name);
        if (numA !== numB) return numA - numB;
        return (a.name || '').localeCompare(b.name || '');
    });

    renderServers(infinetList.length ? infinetList : directory, infinetList.length ? 'live' : 'unknown');
}

// The original addresses remain usable if both status providers are unreachable.
const directory = [
    {
        "category": "block",
        "name": "InfiNet | I | block clb",
        "map": "Copy Love Box IN",
        "ip": "82.148.243.178",
        "port": 25555
    },
    {
        "category": "kog",
        "name": "InfiNet | I | KoG",
        "map": "Challenger",
        "ip": "82.148.243.178",
        "port": 24543
    },
    {
        "category": "kog",
        "name": "InfiNet | II | KoG",
        "map": "YoCkiS5",
        "ip": "82.148.243.178",
        "port": 26234
    },
    {
        "category": "kog",
        "name": "InfiNet | III | KoG",
        "map": "Bl0od-Dens10",
        "ip": "82.148.243.178",
        "port": 29484
    },
    {
        "category": "train",
        "name": "InfiNet | I | Train Gores/kog",
        "map": "Тренировка_Gores",
        "ip": "82.148.243.178",
        "port": 35452
    },
    {
        "category": "fng",
        "name": "InfiNet | I | FNG",
        "map": "FNGIN",
        "ip": "82.148.243.178",
        "port": 34265
    },
    {
        "category": "fng",
        "name": "InfiNet | II | FNG",
        "map": "FNGIN",
        "ip": "82.148.243.178",
        "port": 55555
    }
];
let mode = 'all';
function filterServers() {
    const term = document.querySelector('#query').value.trim().toLowerCase();
    let count = 0;
    for (const row of document.querySelectorAll('.server-card')) {
        row.hidden = (mode !== 'all' && row.dataset.category !== mode)
            || !row.dataset.search.includes(term);
        if (!row.hidden) count++;
    }
    document.querySelector('#serverCount').textContent = count;
    document.querySelector('#noMatches').hidden = count !== 0;
}

function initDirectory() {
    document.querySelector('#query').addEventListener('input', filterServers);
    const modes = document.querySelector('#modes');
    const picker = document.querySelector('#picker');
    document.querySelectorAll('[data-pick]').forEach(row => {
        row.addEventListener('click', () => {
            document.querySelector('#query').value = '';
            modes.querySelector('[data-mode="' + row.dataset.pick + '"]').click();
            picker.showModal();
            picker.scrollTop = 0;
        });
    });
    picker.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            event.preventDefault();
            picker.close();
        }
    });
    picker.addEventListener('click', event => {
        if (event.target !== picker) return;
        const rect = picker.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) picker.close();
    });
    modes.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        mode = button.dataset.mode;
        for (const tab of modes.children) tab.setAttribute('aria-pressed', tab === button);
        filterServers();
    });
    document.querySelector('.servers-grid').addEventListener('click', event => {
        const button = event.target.closest('[data-copy]');
        if (button) copyIP(button.dataset.copy);
    });
    renderServers(directory, 'pending');
}

function renderServers(list, state) {
    const plural = new Intl.PluralRules('ru');
    const words = {one:'игрок', few:'игрока', many:'игроков'};
    for (const row of document.querySelectorAll('.mode-row')) {
        const online = list.filter(s => s.category === row.dataset.pick && s.online);
        const count = online.reduce((sum, s) => sum + (Number(s.players) || 0), 0);
        const status = state === 'pending' ? '…' : state === 'unknown' ? 'Нет данных'
            : online.length ? count + ' ' + words[plural.select(count)] : 'Оффлайн';
        row.querySelector('.population').textContent = status;
    }
    const network = document.querySelector('#network');
    network.className = state;
    const total = list.reduce((sum, s) => sum + (s.online ? Number(s.players) || 0 : 0), 0);
    const label = state === 'live' ? 'Онлайн: ' + total : state === 'pending' ? 'Проверяем онлайн…' : 'Онлайн неизвестен';
    if (network.textContent !== label) network.textContent = label;
    const grid = document.querySelector('.servers-grid');
    const focused = grid.contains(document.activeElement) ? document.activeElement : null;
    const rows = list.map(s => {
        const address = escapeHtml(s.ip + ':' + s.port);
        const title = escapeHtml(s.name.replace(/block clb/i, 'Block CLB'));
        const search = escapeHtml([s.name, s.map, address].join(' ').toLowerCase());
        const players = state !== 'live' ? '—' : s.online
            ? '<b>' + Number(s.players) + '</b> / ' + Number(s.max_players) : 'Оффлайн';
        return `<article class="server-card" data-category="${escapeHtml(s.category || 'block')}" data-search="${search}">
            <div class="mini" aria-hidden="true"></div>
            <h3 class="server-name">${title}</h3>
            <span class="map"><i class="far fa-map"></i> ${escapeHtml(s.map || '—')}</span>
            <span class="players" title="${escapeHtml((s.player_list || []).join(', '))}"><i class="fas fa-user-group"></i> ${players}</span>
            <button type="button" class="server-ip" data-copy="${address}" title="Скопировать IP" aria-label="Скопировать ${address}"><span>${address}</span><i class="far fa-copy"></i></button>
            <a class="join" href="ddnet://${address}" aria-label="Играть на ${title}" title="Открыть в DDNet"><i class="fas fa-play"></i><span>Играть</span></a>
        </article>`;
    }).join('');
    if (grid.source === rows) return;
    grid.source = rows;
    grid.innerHTML = rows;
    filterServers();
    if (focused) {
        const target = Array.from(grid.querySelectorAll('button,a')).find(el => el.outerHTML === focused.outerHTML);
        target?.focus({preventScroll:true});
    }
}

/* --- Dynamic Team (Synced with ZeroX Staff) --- */
async function fetchTeam() {
    const grid = document.getElementById('teamGrid');
    if (!grid) return;

    try {
        const resp = await fetch(`${API_BASE}/staff`, { cache: 'no-store', signal: AbortSignal.timeout(3000) });
        if (!resp.ok) throw new Error('Staff unavailable');
        const data = await resp.json();
        if (!data.success || !Array.isArray(data.staff)) throw new Error('No staff data');

        const staff = data.staff;
        if (staff.length === 0) {
            grid.innerHTML = `
                <div class="team-empty">
                    <i class="fas fa-user-shield"></i>
                    <p class="team-empty-title">Администрация формируется</p>
                    <p style="margin:0;font-size:14px;">По вопросам модерации напиши в Telegram.</p>
                </div>
            `;
            return;
        }

        const roleOrder = { owner: 1, admin: 2, moderator: 3, helper: 4, player: 5 };
        staff.sort((a, b) => (roleOrder[a.role] || 99) - (roleOrder[b.role] || 99));

        const roleMeta = {
            owner:     { title: 'Владелец',      cls: 'owner',     badgeCls: 'role-owner',  icon: 'fa-crown',         desc: 'Руководитель проекта InfiNet' },
            admin:     { title: 'Администратор', cls: 'admin',     badgeCls: 'role-admin',  icon: 'fa-shield-alt',    desc: 'Технический надзор и порядок на серверах' },
            moderator: { title: 'Модератор',     cls: 'moderator', badgeCls: 'role-mod',    icon: 'fa-bolt',          desc: 'Контроль за соблюдением правил проекта' },
            helper:    { title: 'Помощник',      cls: 'helper',    badgeCls: 'role-helper', icon: 'fa-hands-helping', desc: 'Помощь новым игрокам и поддержка' }
        };

        grid.innerHTML = staff.map(m => {
            const r = (m.role || 'player').toLowerCase();
            const meta = roleMeta[r] || { title: 'Игрок', cls: '', badgeCls: '', icon: 'fa-user', desc: 'Участник проекта' };
            const u = escapeHtml(m.display_name || m.username || '—');
            return `
                <div class="team-card ${meta.cls}">
                    <div class="team-avatar">
                        <i class="fas ${meta.icon}"></i>
                    </div>
                    <h3 class="team-name">${u}</h3>
                    <span class="team-role ${meta.badgeCls}">${meta.title}</span>
                    <p class="team-desc">${meta.desc}</p>
                </div>
            `;
        }).join('');
    } catch (err) {
        if (grid.querySelector('.server-loading')) grid.textContent = 'Список команды временно недоступен.';
    }
}

const API_BASE = 'https://82.148.243.178.sslip.io/api';

// Current session state (synced with localStorage)
let {user:currentUser, token:userToken} = session.read();

document.addEventListener('DOMContentLoaded', () => {
    initUserSession();

    initReportForm();


    // Live background polling with game server accounts.db (every 3 seconds)
    if (currentUser && currentUser.username) {
        syncMainUserProfile();
        setInterval(syncMainUserProfile, 3000);
    }
});

async function syncMainUserProfile() {
    if (!currentUser || !currentUser.username) return;
    try {
        const username = currentUser.username;
        const resp = await fetch(`${API_BASE}/user/profile?username=${encodeURIComponent(username)}`, {
            headers: session.headers(username, userToken)
        });
        if (resp.ok) {
            const data = await resp.json();
            if (data.success && data.user && currentUser?.username === username) {
                currentUser = {
                    ...currentUser,
                    ...data.user,
                    inventory: data.inventory || []
                };
                localStorage.setItem('infinet_user', JSON.stringify(currentUser));
                updateNavUser();
                updateReportsVisibility();
            }
        }
    } catch (e) {}
}

function formatNumber(num) {
    if (num === undefined || num === null) return '0';
    return Number(num).toLocaleString('ru-RU');
}



function initUserSession() {
    updateNavUser();
    updateReportsVisibility();
}

function updateNavUser() {
    const area = document.getElementById('navUserArea');
    if (!area) return;

    if (currentUser) {
        const bal = currentUser.money ?? currentUser.balance ?? 0;
        area.innerHTML = `
            <a class="nav-auth-btn nav-user-logged" href="dashboard.html">
                <i class="fas fa-user-astronaut"></i>
                <span class="nav-username">${escapeHtml(currentUser.username)}</span>
                <span class="nav-balance"><img src="img/coin.png" class="coin-icon" alt="Money"> ${formatNumber(bal)}</span>
            </a>
            <button class="nav-logout-inline" title="Выйти" onclick="logoutUser()">
                <i class="fas fa-right-from-bracket"></i>
            </button>
        `;
    } else {
        area.innerHTML = `
            <a class="nav-auth-btn" href="dashboard.html">Войти</a>
        `;
    }
}

function updateReportsVisibility() {
    const lockEl    = document.getElementById('reportsAuthLock');
    const boxEl     = document.getElementById('reportsContainer');
    const badgeEl   = document.getElementById('reportsUserBadge');
    const nickInput = document.getElementById('reporterNick');

    if (currentUser) {
        if (lockEl) lockEl.style.display = 'none';
        if (boxEl)  boxEl.style.display  = 'grid';
        if (badgeEl) badgeEl.textContent = currentUser.username;
        if (nickInput) {
            nickInput.value = currentUser.username;
            nickInput.setAttribute('readonly', 'true');
        }
    } else {
        if (lockEl) lockEl.style.display = 'block';
        if (boxEl)  boxEl.style.display  = 'none';
        if (nickInput) {
            nickInput.value = '';
            nickInput.removeAttribute('readonly');
        }
    }
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.querySelector('#navLinks.open')) {
        document.querySelector('#navToggle').click();
    }
});

function logoutUser() {
    currentUser = null;
    userToken = null;
    session.clear();
    updateNavUser();
    updateReportsVisibility();
    showToastMsg('Вы вышли из профиля.');
}

function openShopFromCatalog() {
    location.href = 'dashboard.html#shop';
}

function pluralItems(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} предмет`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} предмета`;
    return `${n} предметов`;
}

function initCosmeticsShowcase() {
    const tabsEl = document.getElementById('catalogTabs');
    const gridEl = document.getElementById('catalogGrid');
    const searchEl = document.getElementById('catalogSearch');
    const countEl = document.getElementById('catalogCount');
    const toggleBtn = document.getElementById('catalogToggleBtn');
    const toggleLabel = document.getElementById('catalogToggleLabel');
    const toggleCount = document.getElementById('catalogToggleCount');
    const collapsibleEl = document.getElementById('catalogCollapsible');
    if (!tabsEl || !gridEl) return;

    const categories = Array.isArray(window.INFINET_CATEGORIES) ? window.INFINET_CATEGORIES : [];
    const catMap = window.INFINET_CAT_MAP || {};
    const catalog = Array.isArray(window.INFINET_CATALOG) ? window.INFINET_CATALOG : [];

    if (toggleCount) toggleCount.textContent = pluralItems(catalog.length);
    if (toggleBtn && collapsibleEl) {
        toggleBtn.addEventListener('click', () => {
            const willOpen = collapsibleEl.hidden;
            collapsibleEl.hidden = !willOpen;
            toggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
            if (toggleLabel) {
                toggleLabel.textContent = willOpen ? 'Свернуть список товаров' : 'Показать список товаров';
            }
        });
    }

    let activeCat = 'all';
    let query = '';

    function renderTabs() {
        tabsEl.innerHTML = categories.map(cat => {
            const cnt = cat.id === 'all'
                ? catalog.length
                : catalog.filter(item => item.category === cat.id).length;
            return `
                <button type="button" class="catalog-tab ${cat.id === activeCat ? 'active' : ''}" data-cat="${escapeHtml(cat.id)}">
                    <i class="fas ${escapeHtml(cat.icon)}"></i>
                    <span>${escapeHtml(cat.label)}</span>
                    <span style="opacity:0.72;font-size:11px;">${cnt}</span>
                </button>
            `;
        }).join('');

        tabsEl.querySelectorAll('.catalog-tab').forEach(btn => {
            btn.addEventListener('click', () => {
                activeCat = btn.dataset.cat || 'all';
                tabsEl.querySelectorAll('.catalog-tab').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderGrid();
            });
        });
    }

    function renderGrid() {
        const q = query.trim().toLowerCase();
        const filtered = catalog.filter(item => {
            if (activeCat !== 'all' && item.category !== activeCat) return false;
            if (!q) return true;
            const catLabel = (catMap[item.category]?.label || '').toLowerCase();
            return (item.name || '').toLowerCase().includes(q)
                || (item.name_en || '').toLowerCase().includes(q)
                || (item.description || '').toLowerCase().includes(q)
                || (item.badge || '').toLowerCase().includes(q)
                || catLabel.includes(q);
        });

        if (countEl) countEl.textContent = pluralItems(filtered.length);

        if (filtered.length === 0) {
            gridEl.innerHTML = `
                <div class="server-empty-state" style="grid-column: 1/-1;">
                    <i class="fas fa-snowflake"></i>
                    <h3>Ничего не найдено</h3>
                    <p>Попробуй изменить поисковый запрос или выбрать другую категорию.</p>
                </div>
            `;
            return;
        }

        gridEl.innerHTML = filtered.map(item => {
            const meta = catMap[item.category] || { label: 'Косметика', icon: 'fa-snowflake' };
            const isWinter = item.badge === 'ЗИМА';
            const badgeHtml = item.badge
                ? `<span class="c-badge ${isWinter ? 'winter' : 'tag'}">${isWinter ? '❄ ' : ''}${escapeHtml(item.badge)}</span>`
                : '';
            const lvlHtml = item.required_level > 0
                ? `<span class="c-badge lvl">Lv ${item.required_level}</span>`
                : '';
            const durText = item.duration === 'forever' ? '∞ Навсегда' : '30 дн.';
            const highlightCls = item.badge ? ' is-highlight' : '';

            return `
                <article class="cosmetic-card${highlightCls}">
                    <div class="cosmetic-top">
                        <div class="cosmetic-icon"><i class="fas ${escapeHtml(meta.icon)}"></i></div>
                        <div class="cosmetic-badges">
                            ${badgeHtml}
                            ${lvlHtml}
                        </div>
                    </div>
                    <div class="cosmetic-name">${escapeHtml(item.name)}</div>
                    <div class="cosmetic-desc">${escapeHtml(item.description)}</div>
                    <div class="cosmetic-foot">
                        <span class="cosmetic-price">
                            <img src="img/coin.png" class="coin-icon" alt="Money"> ${formatNumber(item.price)}
                        </span>
                        <span class="cosmetic-cat-label">${escapeHtml(meta.label)} &bull; ${durText}</span>
                    </div>
                </article>
            `;
        }).join('');
    }

    if (searchEl) {
        searchEl.addEventListener('input', () => {
            query = searchEl.value || '';
            renderGrid();
        });
    }

    renderTabs();
    renderGrid();
}

/* --- Shop System --- */
function initShopTabs() {
    const tabs = document.querySelectorAll('.shop-tab');
    const cards = document.querySelectorAll('.shop-card');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const cat = tab.dataset.cat;
            cards.forEach(card => {
                if (cat === 'all' || card.dataset.cat === cat) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

async function buyShopItem(itemKey, title, price) {
    if (!currentUser) {
        location.href = 'dashboard.html#shop';
        showToastMsg('Войдите в аккаунт — покупки в личном кабинете!');
        return;
    }
    // Logged in — go to dashboard shop tab
    showToastMsg(`Переходим в кабинет для покупки: ${title}`);
    setTimeout(() => { window.location.href = 'dashboard.html#shop'; }, 700);
}

function simulateTopup(amount) {
    // Topup is now on dashboard — redirect there
    showToastMsg('Пополнение баланса доступно в личном кабинете!');
    setTimeout(() => { window.location.href = 'dashboard.html#bank'; }, 700);
}

/* --- Reports System --- */
function initReportForm() {
    const form = document.getElementById('reportForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!currentUser) {
            location.href = 'dashboard.html#reports';
            showToastMsg('Отправка жалобы доступна только авторизованным игрокам!');
            return;
        }

        const reporter = currentUser.username;
        const target = document.getElementById('targetNick').value.trim();
        const server = document.getElementById('reportServer').value;
        const reason = document.getElementById('reportReason').value;
        const descEl = document.getElementById('reportDesc');
        const desc = descEl ? descEl.value.trim() : '';

        if (!target) {
            showToastMsg('Укажите ник нарушителя!');
            return;
        }

        try {
            const headers = { 'Content-Type': 'application/json' };
            if (currentUser?.username) headers['X-Username'] = currentUser.username;
            if (userToken) headers['Authorization'] = `Bearer ${userToken}`;

            const resp = await fetch(`${API_BASE}/reports/submit`, {
                method: 'POST',
                headers,
                body: JSON.stringify({ reporter, target, server, reason, description: desc })
            });
            const data = await resp.json();
            if (resp.ok && data.success) {
                showToastMsg(`Жалоба на "${target}" отправлена модераторам!`);
            } else {
                showToastMsg(data.error || 'Ошибка отправки жалобы');
            }
        } catch (err) {
            console.log('Saved report error:', err);
        }

        form.reset();
        const nickInput = document.getElementById('reporterNick');
        if (nickInput && currentUser) {
            nickInput.value = currentUser.username;
            nickInput.setAttribute('readonly', 'true');
        }
        showToastMsg(`Репорт на "${target}" передан администрации!`);
    });
}

function showToastMsg(msg, isError = false) {
    const toast = document.getElementById('copyToast');
    if (!toast) return;
    const isErr = isError || (typeof msg === 'string' && (
        msg.toLowerCase().includes('неверн') ||
        msg.toLowerCase().includes('ошибк') ||
        msg.toLowerCase().includes('не найден') ||
        msg.toLowerCase().includes('заполн') ||
        msg.toLowerCase().includes('error')
    ));

    if (isErr) {
        toast.classList.add('error');
        toast.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${escapeHtml(msg)}`;
    } else {
        toast.classList.remove('error');
        toast.innerHTML = `<i class="fas fa-check-circle"></i> ${escapeHtml(msg)}`;
    }

    toast.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, m => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[m]));
}
