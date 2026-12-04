/**
 * ALL IN SMP - Główny moduł skryptu aplikacji
 * Obsługuje renderowanie danych z SITE_CONFIG, API statusu, modalne okna, ItemShop, rankingi oraz interakcje UI.
 */

(function () {
  'use strict';

  // Stan aplikacji
  const state = {
    activeShopTab: 'ranks',
    activeRankingTab: 'hearts',
    selectedProduct: null
  };

  /**
   * Bezpieczne odświeżanie ikon Lucide po manipulacjach DOM
   */
  function refreshIcons() {
    if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
      lucide.createIcons();
    }
  }

  /**
   * System powiadomień Toast
   */
  function showToast(title, message, isError = false) {
    const toast = document.getElementById('toast');
    const toastTitle = document.getElementById('toast-title');
    const toastMsg = document.getElementById('toast-message');

    if (!toast || !toastTitle || !toastMsg) return;

    toastTitle.textContent = title;
    toastMsg.textContent = message;

    const innerCard = toast.firstElementChild;
    if (innerCard) {
      if (isError) {
        innerCard.classList.remove('border-l-lifesteal-red');
        innerCard.classList.add('border-l-amber-500');
      } else {
        innerCard.classList.remove('border-l-amber-500');
        innerCard.classList.add('border-l-lifesteal-red');
      }
    }

    toast.classList.remove('translate-y-24', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    if (window._toastTimeout) clearTimeout(window._toastTimeout);
    window._toastTimeout = setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-24', 'opacity-0');
    }, 3500);
  }

  /**
   * Kopiowanie adresu IP do schowka z feedbackiem wizualnym
   */
  function handleCopyIP() {
    if (!window.SITE_CONFIG || !window.SITE_CONFIG.server) return;
    const ip = window.SITE_CONFIG.server.ip;

    navigator.clipboard.writeText(ip).then(() => {
      showToast('Skopiowano IP!', `Adres ${ip} został pomyślnie skopiowany.`);

      const ipTextEl = document.getElementById('hero-ip-text');
      if (ipTextEl) {
        const originalText = ipTextEl.textContent;
        ipTextEl.textContent = 'Skopiowano pomyślnie!';
        ipTextEl.classList.add('text-emerald-400');
        setTimeout(() => {
          ipTextEl.textContent = originalText;
          ipTextEl.classList.remove('text-emerald-400');
        }, 2200);
      }
    }).catch((err) => {
      console.error('Błąd kopiowania IP:', err);
      showToast('Błąd kopiowania', 'Zezwól przeglądarce na dostęp do schowka.', true);
    });
  }

  /**
   * Pobieranie liczby graczy online (mcsrvstat.us API + fallback)
   */
  async function fetchOnlineStatus() {
    const config = window.SITE_CONFIG?.server;
    if (!config) return;

    const onlineEl = document.getElementById('online-count');
    const maxOnlineEl = document.getElementById('max-online-count');
    const mobOnlineEl = document.getElementById('mobile-online-count');
    const mobMaxEl = document.getElementById('mobile-max-online');

    const setCounts = (current, max) => {
      if (onlineEl) onlineEl.textContent = current;
      if (maxOnlineEl) maxOnlineEl.textContent = max;
      if (mobOnlineEl) mobOnlineEl.textContent = current;
      if (mobMaxEl) mobMaxEl.textContent = max;
    };

    // Wartości domyślne na wypadek błędu/offline
    const fallbackCurrent = config.mockOnline?.current ?? 48;
    const fallbackMax = config.mockOnline?.max ?? 100;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(`https://api.mcsrvstat.us/3/${config.ip}`, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data && data.online && data.players) {
          setCounts(data.players.online ?? fallbackCurrent, data.players.max ?? fallbackMax);
          return;
        }
      }
    } catch (e) {
      console.info('Użyto wartości fallback dla stanu online serwera:', e.message);
    }

    setCounts(fallbackCurrent, fallbackMax);
  }

  /**
   * Renderowanie sekcji Hero i stałych elementów nagłówka / stopki
   */
  function renderStaticSections() {
    const cfg = window.SITE_CONFIG;
    if (!cfg) return;

    // Header & Meta
    const navServerName = document.getElementById('nav-server-name');
    const navEdition = document.getElementById('nav-edition');
    const heroTitle = document.getElementById('hero-title');
    const heroTagline = document.getElementById('hero-tagline');
    const heroVersionBadge = document.getElementById('hero-version-badge');
    const heroIpText = document.getElementById('hero-ip-text');
    const statEngine = document.getElementById('stat-engine');
    const statEdition = document.getElementById('stat-edition');

    if (navServerName) navServerName.textContent = cfg.server.name;
    if (navEdition) navEdition.textContent = cfg.server.edition;
    if (heroTitle) {
      heroTitle.innerHTML = `ALL IN <span class="bg-gradient-to-r from-lifesteal-red via-rose-500 to-amber-500 bg-clip-text text-transparent">SMP</span>`;
    }
    if (heroTagline) heroTagline.textContent = cfg.server.heroTagline;
    if (heroVersionBadge) heroVersionBadge.textContent = cfg.server.version;
    if (heroIpText) heroIpText.textContent = cfg.server.ip;
    if (statEngine) statEngine.textContent = `${cfg.server.engine} 1.21`;
    if (statEdition) statEdition.textContent = cfg.server.edition;

    // Discord linki
    const discordButtons = [
      document.getElementById('nav-discord-btn'),
      document.getElementById('mobile-discord-btn'),
      document.getElementById('hero-discord-btn'),
      document.getElementById('staff-discord-btn')
    ];
    discordButtons.forEach((btn) => {
      if (btn) btn.href = cfg.server.discordUrl;
    });

    // Stopka
    const footerName = document.getElementById('footer-server-name');
    const footerTag = document.getElementById('footer-tagline');
    const footerOp = document.getElementById('footer-operator');
    const currentYear = document.getElementById('current-year');

    if (footerName) footerName.textContent = cfg.server.name;
    if (footerTag) footerTag.textContent = cfg.server.heroTagline;
    if (footerOp && cfg.legal?.operator) {
      footerOp.textContent = `Operator: ${cfg.legal.operator.companyName} • ${cfg.legal.operator.nip} • ${cfg.legal.operator.address}`;
    }
    if (currentYear) currentYear.textContent = new Date().getFullYear();
  }

  /**
   * Renderowanie sekcji Mechaniki
   */
  function renderMechanics() {
    const grid = document.getElementById('mechanics-grid');
    const mechanics = window.SITE_CONFIG?.mechanics;
    if (!grid || !Array.isArray(mechanics)) return;

    const iconMap = {
      'heart-pulse': 'heart-pulse',
      'shield-crossed': 'shield-alert',
      coins: 'coins',
      hammer: 'hammer'
    };

    grid.innerHTML = mechanics
      .map(
        (m) => `
        <article class="glass-panel glass-panel-hover p-6 sm:p-8 rounded-3xl border border-zinc-800/80 flex flex-col justify-between space-y-4">
          <div>
            <div class="flex items-center justify-between mb-4">
              <div class="w-12 h-12 rounded-2xl bg-lifesteal-red/10 border border-lifesteal-red/20 flex items-center justify-center text-lifesteal-red">
                <i data-lucide="${iconMap[m.icon] || 'sparkles'}" class="w-6 h-6"></i>
              </div>
              <span class="text-[10px] font-bold px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">${m.badge}</span>
            </div>
            <span class="text-xs font-bold text-lifesteal-red uppercase tracking-wider">${m.subtitle}</span>
            <h3 class="text-xl font-black text-white mt-1">${m.title}</h3>
            <p class="text-zinc-400 text-xs sm:text-sm mt-2 leading-relaxed">${m.description}</p>
          </div>
        </article>
      `
      )
      .join('');
  }

  /**
   * Renderowanie Rang (Karty & Tabela porównawcza)
   */
  function renderRanks() {
    const cardsGrid = document.getElementById('ranks-cards-grid');
    const compTable = document.getElementById('ranks-comparison-table');
    const ranks = window.SITE_CONFIG?.ranks;
    if (!ranks) return;

    // Karty Rang
    if (cardsGrid) {
      cardsGrid.innerHTML = ranks
        .map(
          (rank) => `
        <div class="glass-panel rounded-3xl p-6 sm:p-8 border ${
          rank.popular ? 'border-lifesteal-red shadow-glow-red' : 'border-zinc-800'
        } flex flex-col justify-between relative overflow-hidden">
          ${
            rank.popular
              ? '<div class="absolute top-0 right-0 bg-lifesteal-red text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-bl-2xl">Najpopularniejsza</div>'
              : ''
          }
          <div class="space-y-4">
            <div>
              <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">${rank.duration}</span>
              <h3 class="text-3xl font-black text-white mt-3 flex items-center gap-2">
                ${rank.name} <span class="text-xs font-mono text-lifesteal-red">${rank.prefix}</span>
              </h3>
              <p class="text-2xl font-black text-lifesteal-red mt-1">${rank.price}</p>
            </div>
            <div class="space-y-2.5 pt-2 border-t border-zinc-800 text-xs text-zinc-300 font-medium">
              <div class="flex items-center justify-between py-1 border-b border-zinc-800/40">
                <span class="text-zinc-400">Zestawy:</span>
                <strong class="text-white text-right">${rank.features.kits}</strong>
              </div>
              <div class="flex items-center justify-between py-1 border-b border-zinc-800/40">
                <span class="text-zinc-400">Dostępne domy:</span>
                <strong class="text-white">${rank.features.homes}</strong>
              </div>
              <div class="flex items-center justify-between py-1 border-b border-zinc-800/40">
                <span class="text-zinc-400">Enderchest:</span>
                <strong class="text-white">${rank.features.enderchest}</strong>
              </div>
              <div class="flex items-center justify-between py-1 border-b border-zinc-800/40">
                <span class="text-zinc-400">Startowe serca:</span>
                <strong class="text-lifesteal-red">${rank.features.startingHearts}</strong>
              </div>
              <div class="flex items-center justify-between py-1">
                <span class="text-zinc-400">Komendy:</span>
                <strong class="text-white text-right max-w-[160px] truncate" title="${rank.features.commands}">${rank.features.commands}</strong>
              </div>
            </div>
          </div>
          <div class="pt-6">
            <button data-buy-id="${rank.id}" data-buy-name="${rank.name} (${rank.prefix})" data-buy-price="${rank.price}" class="btn-buy-trigger w-full py-3.5 rounded-xl ${
            rank.popular
              ? 'bg-gradient-to-r from-lifesteal-red to-lifesteal-darkRed text-white shadow-glow-red hover:scale-[1.02]'
              : 'bg-zinc-800 hover:bg-zinc-700 text-white'
          } font-bold text-sm transition-all flex items-center justify-center gap-2">
              <i data-lucide="shopping-bag" class="w-4 h-4"></i>
              <span>Kup teraz</span>
            </button>
          </div>
        </div>
      `
        )
        .join('');
    }

    // Tabela Porównawcza Rang
    if (compTable) {
      compTable.innerHTML = `
        <thead>
          <tr class="border-b border-zinc-800 bg-dark-900 text-xs text-zinc-400 uppercase tracking-wider">
            <th class="py-4 px-6">Funkcja / Cecha</th>
            ${ranks
              .map(
                (r) => `<th class="py-4 px-6 text-center text-white font-bold">${r.name} <span class="block text-[10px] text-lifesteal-red font-mono">${r.prefix}</span></th>`
              )
              .join('')}
          </tr>
        </thead>
        <tbody class="divide-y divide-zinc-800/60">
          <tr>
            <td class="py-3.5 px-6 font-semibold text-zinc-300">Czas trwania</td>
            ${ranks.map((r) => `<td class="py-3.5 px-6 text-center text-zinc-300">${r.features.time}</td>`).join('')}
          </tr>
          <tr>
            <td class="py-3.5 px-6 font-semibold text-zinc-300">Prefix na czacie</td>
            ${ranks.map((r) => `<td class="py-3.5 px-6 text-center font-mono font-bold text-lifesteal-red">${r.features.prefix}</td>`).join('')}
          </tr>
          <tr>
            <td class="py-3.5 px-6 font-semibold text-zinc-300">Zestawy (/kit)</td>
            ${ranks.map((r) => `<td class="py-3.5 px-6 text-center text-zinc-300 text-xs">${r.features.kits}</td>`).join('')}
          </tr>
          <tr>
            <td class="py-3.5 px-6 font-semibold text-zinc-300">Liczba domów (/home)</td>
            ${ranks.map((r) => `<td class="py-3.5 px-6 text-center text-zinc-300">${r.features.homes}</td>`).join('')}
          </tr>
          <tr>
            <td class="py-3.5 px-6 font-semibold text-zinc-300">Przenośny Enderchest (/ec)</td>
            ${ranks.map((r) => `<td class="py-3.5 px-6 text-center text-zinc-300">${r.features.enderchest}</td>`).join('')}
          </tr>
          <tr>
            <td class="py-3.5 px-6 font-semibold text-zinc-300">Dodatkowe komendy</td>
            ${ranks.map((r) => `<td class="py-3.5 px-6 text-center text-zinc-300 text-xs">${r.features.commands}</td>`).join('')}
          </tr>
          <tr>
            <td class="py-3.5 px-6 font-semibold text-zinc-300">Rezerwacja slota</td>
            ${ranks.map((r) => `<td class="py-3.5 px-6 text-center text-emerald-400 font-bold">${r.features.slotReservation}</td>`).join('')}
          </tr>
          <tr>
            <td class="py-3.5 px-6 font-semibold text-zinc-300">Dodatkowe serca na start</td>
            ${ranks.map((r) => `<td class="py-3.5 px-6 text-center text-lifesteal-red font-bold">${r.features.startingHearts}</td>`).join('')}
          </tr>
          <tr class="bg-dark-900/50">
            <td class="py-4 px-6 font-black text-white">Akcja</td>
            ${ranks
              .map(
                (r) => `
              <td class="py-4 px-6 text-center">
                <button data-buy-id="${r.id}" data-buy-name="${r.name}" data-buy-price="${r.price}" class="btn-buy-trigger px-4 py-2 rounded-xl bg-lifesteal-red hover:bg-red-600 text-white font-bold text-xs shadow-md transition-colors">
                  Kup (${r.price})
                </button>
              </td>`
              )
              .join('')}
          </tr>
        </tbody>
      `;
    }
  }

  /**
   * Renderowanie przedmiotów jednorazowych w sklepie
   */
  function renderShopItems() {
    const grid = document.getElementById('shop-items-grid');
    const items = window.SITE_CONFIG?.shopItems;
    if (!grid || !Array.isArray(items)) return;

    grid.innerHTML = items
      .map(
        (item) => `
      <div class="glass-panel glass-panel-hover p-6 rounded-3xl border border-zinc-800 flex flex-col justify-between space-y-4">
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-bold px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">${item.category}</span>
            <span class="text-[10px] font-bold px-2.5 py-1 rounded-full bg-lifesteal-red/20 text-lifesteal-red border border-lifesteal-red/30">${item.badge}</span>
          </div>
          <div>
            <h4 class="text-lg font-black text-white">${item.name}</h4>
            <p class="text-lifesteal-red font-bold text-base mt-1">${item.price}</p>
          </div>
          <p class="text-zinc-400 text-xs leading-relaxed">${item.description}</p>
        </div>
        <div>
          <button data-buy-id="${item.id}" data-buy-name="${item.name}" data-buy-price="${item.price}" class="btn-buy-trigger w-full py-3 rounded-xl bg-zinc-800 hover:bg-lifesteal-red text-white font-bold text-xs transition-all flex items-center justify-center gap-2">
            <i data-lucide="shopping-cart" class="w-4 h-4"></i>
            <span>Kup teraz</span>
          </button>
        </div>
      </div>
    `
      )
      .join('');
  }

  /**
   * Przełączanie zakładek w ItemShopie
   */
  function switchShopTab(tab) {
    state.activeShopTab = tab;
    const ranksTabBtn = document.getElementById('shop-tab-ranks');
    const itemsTabBtn = document.getElementById('shop-tab-items');
    const ranksContent = document.getElementById('shop-content-ranks');
    const itemsContent = document.getElementById('shop-content-items');

    if (!ranksTabBtn || !itemsTabBtn || !ranksContent || !itemsContent) return;

    if (tab === 'ranks') {
      ranksTabBtn.className = 'px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 bg-lifesteal-red text-white shadow-lg shadow-lifesteal-red/25';
      itemsTabBtn.className = 'px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 text-zinc-400 hover:text-white';
      ranksContent.classList.remove('hidden');
      itemsContent.classList.add('hidden');
    } else {
      itemsTabBtn.className = 'px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 bg-lifesteal-red text-white shadow-lg shadow-lifesteal-red/25';
      ranksTabBtn.className = 'px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 text-zinc-400 hover:text-white';
      itemsContent.classList.remove('hidden');
      ranksContent.classList.add('hidden');
    }

    refreshIcons();
  }

  /**
   * Renderowanie Rankingu (Hearts / Kills / Clans)
   */
  function renderRanking(type = 'hearts') {
    state.activeRankingTab = type;
    const tbody = document.getElementById('ranking-table-body');
    const header = document.getElementById('ranking-value-header');
    const rankings = window.SITE_CONFIG?.rankings;
    if (!tbody || !rankings || !rankings[type]) return;

    const data = rankings[type];

    if (header) {
      if (type === 'hearts') header.textContent = 'Liczba Serc';
      else if (type === 'kills') header.textContent = 'Zabójstwa (K/D)';
      else if (type === 'clans') header.textContent = 'Punkty Klanu';
    }

    tbody.innerHTML = data
      .map(
        (row) => `
      <tr class="hover:bg-zinc-800/40 transition-colors">
        <td class="py-4 px-6 text-center font-black ${
          row.rank === 1
            ? 'text-amber-400 text-lg'
            : row.rank === 2
            ? 'text-zinc-300 text-base'
            : row.rank === 3
            ? 'text-amber-600'
            : 'text-zinc-500'
        }">
          #${row.rank}
        </td>
        <td class="py-4 px-6 flex items-center gap-3 font-bold text-white">
          <img src="https://mc-heads.net/avatar/${encodeURIComponent(row.name)}/32" alt="${row.name}" class="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700" onerror="this.src='https://mc-heads.net/avatar/Steve/32'">
          <span>${row.name}</span>
        </td>
        <td class="py-4 px-6 text-right font-bold text-lifesteal-red">
          ${row.value}
        </td>
      </tr>
    `
      )
      .join('');
  }

  /**
   * Przełączanie zakładek Rankingu
   */
  function switchRankingTab(type) {
    const btnHearts = document.getElementById('rank-tab-hearts');
    const btnKills = document.getElementById('rank-tab-kills');
    const btnClans = document.getElementById('rank-tab-clans');

    [btnHearts, btnKills, btnClans].forEach((b) => {
      if (b) {
        b.className = 'px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all text-zinc-400 hover:text-white';
      }
    });

    const activeBtn = type === 'hearts' ? btnHearts : type === 'kills' ? btnKills : btnClans;
    if (activeBtn) {
      activeBtn.className = 'px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all bg-lifesteal-red text-white shadow-md';
    }

    renderRanking(type);
  }

  /**
   * Renderowanie instrukcji "Jak zagrać?"
   */
  function renderHowToPlay() {
    const grid = document.getElementById('how-to-play-grid');
    const steps = window.SITE_CONFIG?.howToPlay;
    if (!grid || !Array.isArray(steps)) return;

    grid.innerHTML = steps
      .map(
        (step) => `
      <article class="glass-panel p-6 sm:p-8 rounded-3xl border border-zinc-800 flex flex-col justify-between space-y-4">
        <div class="space-y-3">
          <div class="w-10 h-10 rounded-xl bg-lifesteal-red/10 border border-lifesteal-red/30 flex items-center justify-center text-lifesteal-red font-black text-sm">
            0${step.step}
          </div>
          <h3 class="text-lg font-black text-white">${step.title}</h3>
          <p class="text-zinc-400 text-xs sm:text-sm leading-relaxed">${step.description}</p>
        </div>
      </article>
    `
      )
      .join('');
  }

  /**
   * Renderowanie Regulaminu serwera
   */
  function renderRules() {
    const container = document.getElementById('rules-container');
    const rules = window.SITE_CONFIG?.rules;
    if (!container || !Array.isArray(rules)) return;

    container.innerHTML = rules
      .map(
        (rule) => `
      <div class="glass-panel rounded-2xl border border-zinc-800 overflow-hidden hover:border-zinc-700 transition-colors">
        <div class="p-6 flex items-start gap-4">
          <div class="w-8 h-8 rounded-xl bg-lifesteal-red/10 border border-lifesteal-red/20 flex items-center justify-center text-lifesteal-red font-black text-xs flex-shrink-0 mt-0.5">
            ${rule.id}
          </div>
          <div class="space-y-1">
            <h4 class="font-bold text-white text-base">${rule.title}</h4>
            <p class="text-zinc-400 text-xs sm:text-sm leading-relaxed">${rule.description}</p>
          </div>
        </div>
      </div>
    `
      )
      .join('');
  }

  /**
   * Renderowanie Administracji
   */
  function renderStaff() {
    const grid = document.getElementById('staff-grid');
    const staff = window.SITE_CONFIG?.staff;
    const discordUrl = window.SITE_CONFIG?.server?.discordUrl || '#';
    if (!grid || !Array.isArray(staff)) return;

    grid.innerHTML = staff
      .map(
        (member) => `
      <div class="glass-panel rounded-3xl p-6 border border-zinc-800 text-center space-y-4 flex flex-col items-center justify-between">
        <div class="space-y-3 w-full flex flex-col items-center">
          <div class="relative w-24 h-36 flex items-center justify-center">
            <img src="https://mc-heads.net/body/${encodeURIComponent(member.nick)}/100" alt="${member.nick}" class="h-36 drop-shadow-2xl hover:scale-105 transition-transform" onerror="this.src='https://mc-heads.net/body/Steve/100'">
          </div>
          <div class="space-y-1 pt-2">
            <h4 class="text-lg font-bold text-white">${member.nick}</h4>
            <span class="text-xs font-bold px-3 py-1 rounded-full border inline-block" style="color: ${member.roleColor}; border-color: ${member.roleColor}40; background-color: ${member.roleColor}15;">
              ${member.role}
            </span>
          </div>
        </div>
        <div class="w-full pt-4 border-t border-zinc-800/60">
          <a href="${discordUrl}" target="_blank" rel="noopener noreferrer" class="text-xs text-zinc-400 hover:text-white font-medium flex items-center justify-center gap-1.5 transition-colors">
            <i data-lucide="message-square" class="w-3.5 h-3.5 text-[#5865F2]"></i>
            <span>Napisz na Discord</span>
          </a>
        </div>
      </div>
    `
      )
      .join('');
  }

  /**
   * Modal Zakupu - Obsługa otwierania i resetowania
   */
  function openCheckoutModal(productId, productName, productPrice) {
    state.selectedProduct = { id: productId, name: productName, price: productPrice };

    const modal = document.getElementById('checkout-modal');
    const titleEl = document.getElementById('modal-product-title');
    const priceEl = document.getElementById('modal-product-price');
    const idInput = document.getElementById('modal-product-id');
    const form = document.getElementById('checkout-form');

    if (!modal || !titleEl || !priceEl || !idInput) return;

    titleEl.textContent = `Zakup: ${productName}`;
    priceEl.textContent = productPrice;
    idInput.value = productId;

    // Reset formularza
    if (form) {
      form.style.display = 'block';
      const summaryEl = document.getElementById('checkout-summary-box');
      if (summaryEl) summaryEl.remove();
      form.reset();
    }

    modal.classList.remove('opacity-0', 'pointer-events-none');
    const card = modal.querySelector('.transform');
    if (card) card.classList.remove('scale-95');

    refreshIcons();
  }

  function closeCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    if (!modal) return;

    modal.classList.add('opacity-0', 'pointer-events-none');
    const card = modal.querySelector('.transform');
    if (card) card.classList.add('scale-95');
  }

  /**
   * Walidacja nicku Minecraft (3-16 znaków, [a-zA-Z0-9_])
   */
  function validateMinecraftNick(nick) {
    const regex = /^[a-zA-Z0-9_]{3,16}$/;
    return regex.test(nick);
  }

  /**
   * Obsługa zatwierdzenia zakupu w modalu
   */
  function handleCheckoutSubmit(e) {
    e.preventDefault();

    const nickInput = document.getElementById('minecraft-nick');
    const legalCheckbox = document.getElementById('legal-consent');
    const paymentRadio = document.querySelector('input[name="payment-method"]:checked');
    const form = document.getElementById('checkout-form');
    const modalContentContainer = form?.parentElement;

    if (!nickInput || !legalCheckbox || !paymentRadio) return;

    const nick = nickInput.value.trim();
    const paymentMethod = paymentRadio.value.toUpperCase();

    // 1. Walidacja nicku
    if (!validateMinecraftNick(nick)) {
      showToast('Nieprawidłowy nick', 'Nick Minecraft musi mieć od 3 do 16 znaków (tylko litery, cyfry i _).', true);
      nickInput.focus();
      return;
    }

    // 2. Walidacja zgody prawnej
    if (!legalCheckbox.checked) {
      showToast('Wymagana zgoda', 'Musisz zaakceptować warunki dostarczenia treści cyfrowej.', true);
      legalCheckbox.focus();
      return;
    }

    const currentProd = state.selectedProduct || {
      name: 'Produkt',
      price: '0.00 zł',
      id: 'custom'
    };

    // Ekran podsumowania wewnątrz modalu
    form.style.display = 'none';

    const summaryBox = document.createElement('div');
    summaryBox.id = 'checkout-summary-box';
    summaryBox.className = 'space-y-5 pt-2';
    summaryBox.innerHTML = `
      <div class="p-4 rounded-2xl bg-zinc-900 border border-zinc-700/80 space-y-3">
        <div class="flex items-center gap-2 text-emerald-400 font-bold text-sm">
          <i data-lucide="check-circle" class="w-5 h-5"></i>
          <span>Zamówienie gotowe do opłacenia</span>
        </div>
        <div class="text-xs text-zinc-300 space-y-1.5 pt-2 border-t border-zinc-800">
          <div class="flex justify-between">
            <span class="text-zinc-400">Produkt:</span>
            <span class="font-bold text-white">${currentProd.name}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-zinc-400">Kwota do zapłaty:</span>
            <span class="font-bold text-lifesteal-red">${currentProd.price}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-zinc-400">Nick Minecraft:</span>
            <span class="font-bold text-white font-mono">${nick}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-zinc-400">Metoda:</span>
            <span class="font-bold text-white">${paymentMethod}</span>
          </div>
        </div>
      </div>

      <div class="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 leading-relaxed">
        <strong>Tryb testowy:</strong> Bramka płatności (CashBill/HotPay/Paybylink) oraz automatyczne wykonanie komendy RCON na serwerze zostaną podłączone po integracji z backendem.
      </div>

      <div class="flex items-center gap-3 pt-2">
        <button type="button" id="summary-finish-btn" class="w-full py-3.5 rounded-xl bg-gradient-to-r from-lifesteal-red to-lifesteal-darkRed text-white font-bold text-xs shadow-glow-red hover:opacity-90 transition-all">
          Zakończ symulację
        </button>
      </div>
    `;

    modalContentContainer.appendChild(summaryBox);
    refreshIcons();

    document.getElementById('summary-finish-btn')?.addEventListener('click', () => {
      closeCheckoutModal();
      showToast('Symulacja ukończona', `Zamówienie dla gracza ${nick} zostało pomyślnie przetworzone.`);
    });
  }

  /**
   * Modale Prawne (Regulamin Sklepu, Polityka Prywatności)
   */
  function openLegalModal(type) {
    const modal = document.getElementById('legal-modal');
    const titleEl = document.getElementById('legal-modal-title');
    const contentEl = document.getElementById('legal-modal-content');
    const legal = window.SITE_CONFIG?.legal;

    if (!modal || !titleEl || !contentEl || !legal) return;

    if (type === 'shopTerms') {
      titleEl.textContent = 'Regulamin ItemShopu';
      contentEl.innerHTML = `
        <p><strong>1. Charakter zakupów:</strong> Usługi i przedmioty oferowane w ItemShopie serwera ${window.SITE_CONFIG.server.name} stanowią dobrowolne wsparcie serwera na pokrycie kosztów hostingu, oprogramowania i rozwoju.</p>
        <p><strong>2. Utrata prawa do odstąpienia:</strong> ${legal.shopTerms.summary}</p>
        <p><strong>3. Procedura reklamacyjna:</strong> Reklamacje dotyczące niedostarczenia zakupionej rangi lub przedmiotu można składać w terminie 14 dni od momentu transakcji poprzez ticket na oficjalnym serwerze Discord (${window.SITE_CONFIG.server.discordUrl}) lub mailowo na adres: <strong class="text-white">${legal.operator.email}</strong>. Zgłoszenie powinno zawierać nick gracza, datę, godzinę oraz numer identyfikacyjny płatności.</p>
        <p><strong>4. Operator:</strong> ${legal.operator.companyName}, ${legal.operator.address}, ${legal.operator.nip}, ${legal.operator.regon}.</p>
      `;
    } else if (type === 'privacyPolicy') {
      titleEl.textContent = 'Polityka Prywatności i RODO';
      contentEl.innerHTML = `
        <p><strong>1. Administrator Danych:</strong> Administratorem Twoich danych osobowych jest ${legal.operator.companyName} z siedzibą: ${legal.operator.address}.</p>
        <p><strong>2. Zakres zbieranych danych:</strong> ${legal.privacyPolicy.summary}</p>
        <p><strong>3. Podstawa prawna:</strong> Przetwarzanie danych odbywa się na podstawie art. 6 ust. 1 lit. b RODO (niezbędność do wykonania umowy o świadczenie usługi cyfrowej) oraz lit. f RODO (prawnie uzasadniony interes administratora w celu ochrony przed oszustwami).</p>
        <p><strong>4. Prawa przysługujące graczowi:</strong> Masz prawo do wglądu w swoje dane, ich sprostowania, żądania ich usunięcia, ograniczenia przetwarzania oraz wniesienia sprzeciwu. W tym celu skontaktuj się pod adresem: <strong class="text-white">${legal.operator.email}</strong>.</p>
      `;
    }

    modal.classList.remove('opacity-0', 'pointer-events-none');
    const card = modal.querySelector('.transform');
    if (card) card.classList.remove('scale-95');
    refreshIcons();
  }

  function closeLegalModal() {
    const modal = document.getElementById('legal-modal');
    if (!modal) return;

    modal.classList.add('opacity-0', 'pointer-events-none');
    const card = modal.querySelector('.transform');
    if (card) card.classList.add('scale-95');
  }

  /**
   * Płynne animacje pojawiania się sekcji (Intersection Observer)
   */
  function setupScrollAnimations() {
    const sections = document.querySelectorAll('main > section');
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-8');
            entry.target.classList.add('opacity-100', 'translate-y-0');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    sections.forEach((sec, idx) => {
      if (idx > 0) {
        sec.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-8');
        observer.observe(sec);
      }
    });
  }

  /**
   * Rejestracja globalnych listenerów zdarzeń (delegacja zdarzeń)
   */
  function bindGlobalEvents() {
    // Kopiowanie IP
    document.querySelectorAll('[data-copy-ip], button[onclick*="copyServerIP"]').forEach((btn) => {
      btn.onclick = null; // usuń inline handler
      btn.addEventListener('click', handleCopyIP);
    });

    // Przełączniki sklepu
    const shopRanksBtn = document.getElementById('shop-tab-ranks');
    const shopItemsBtn = document.getElementById('shop-tab-items');
    if (shopRanksBtn) {
      shopRanksBtn.onclick = null;
      shopRanksBtn.addEventListener('click', () => switchShopTab('ranks'));
    }
    if (shopItemsBtn) {
      shopItemsBtn.onclick = null;
      shopItemsBtn.addEventListener('click', () => switchShopTab('items'));
    }

    // Przełączniki rankingu
    const rankHeartsBtn = document.getElementById('rank-tab-hearts');
    const rankKillsBtn = document.getElementById('rank-tab-kills');
    const rankClansBtn = document.getElementById('rank-tab-clans');

    if (rankHeartsBtn) {
      rankHeartsBtn.onclick = null;
      rankHeartsBtn.addEventListener('click', () => switchRankingTab('hearts'));
    }
    if (rankKillsBtn) {
      rankKillsBtn.onclick = null;
      rankKillsBtn.addEventListener('click', () => switchRankingTab('kills'));
    }
    if (rankClansBtn) {
      rankClansBtn.onclick = null;
      rankClansBtn.addEventListener('click', () => switchRankingTab('clans'));
    }

    // Delegacja przycisków zakupu w sklepie
    document.addEventListener('click', (e) => {
      const buyTrigger = e.target.closest('.btn-buy-trigger');
      if (buyTrigger) {
        const id = buyTrigger.getAttribute('data-buy-id') || 'custom';
        const name = buyTrigger.getAttribute('data-buy-name') || 'Produkt';
        const price = buyTrigger.getAttribute('data-buy-price') || '0.00 zł';
        openCheckoutModal(id, name, price);
      }
    });

    // Formularz zakupu
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
      checkoutForm.onsubmit = null;
      checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }

    // Zamykanie modali po kliknięciu tła
    const checkoutModal = document.getElementById('checkout-modal');
    if (checkoutModal) {
      checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) closeCheckoutModal();
      });
    }

    const legalModal = document.getElementById('legal-modal');
    if (legalModal) {
      legalModal.addEventListener('click', (e) => {
        if (e.target === legalModal) closeLegalModal();
      });
    }

    // Esc zamyka aktywne modale
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCheckoutModal();
        closeLegalModal();
      }
    });
  }

  /**
   * Główna inicjalizacja po załadowaniu DOM
   */
  function init() {
    if (typeof window.SITE_CONFIG === 'undefined') {
      console.error('BŁĄD: Obiekt SITE_CONFIG nie został znaleziony. Upewnij się, że config.js jest załadowany przed app.js.');
      return;
    }

    // Eksport funkcji do przestrzeni globalnej dla kompatybilności z atrybutami inline
    window.openCheckoutModal = openCheckoutModal;
    window.closeCheckoutModal = closeCheckoutModal;
    window.openLegalModal = openLegalModal;
    window.closeLegalModal = closeLegalModal;
    window.copyServerIP = handleCopyIP;
    window.switchShopTab = switchShopTab;
    window.switchRankingTab = switchRankingTab;

    // Renderowanie sekcji
    renderStaticSections();
    renderMechanics();
    renderRanks();
    renderShopItems();
    renderRanking('hearts');
    renderHowToPlay();
    renderRules();
    renderStaff();

    // Pobranie danych online
    fetchOnlineStatus();
    setInterval(fetchOnlineStatus, 45000);

    // Zdarzenia i animacje
    bindGlobalEvents();
    setupScrollAnimations();
    refreshIcons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
