document.addEventListener('DOMContentLoaded', () => {
    // --- SVG ICONS LIBRARY ---
    const ICONS = {
        edit: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>`,
        copy: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
        note: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M13 8H7"/><path d="M17 12H7"/></svg>`,
        calendar: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
        box: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
        wallet: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>`,
        whatsapp: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
        trash: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>`,
        check: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
        x: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
        minus: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>`,
        plus: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
        catUmum: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
        catSayur: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
        catDaging: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"/><path d="M18 12v.5"/><path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"/><path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"/></svg>`,
        catBumbu: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="m4.93 4.93 2.83 2.83"/><path d="M2 12h4"/><path d="m19.07 4.93-2.83 2.83"/><path d="M22 12h-4"/><path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"/><path d="M12 18v4"/></svg>`,
        catMinuman: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>`,
        catBersih: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`
    };

    // --- DOM Elements ---
    const dashboardView = document.getElementById('dashboard-view');
    const memoView = document.getElementById('memo-view');
    const settingsView = document.getElementById('settings-view');
    const detailView = document.getElementById('detail-view');
    
    const listsContainer = document.getElementById('lists-container');
    const newListInput = document.getElementById('new-list-input');
    const createListBtn = document.getElementById('create-list-btn');
    const backBtn = document.getElementById('back-btn');
    const currentListTitle = document.getElementById('current-list-title');

    const itemInput = document.getElementById('item-input');
    const priceInput = document.getElementById('price-input');
    const categorySelect = document.getElementById('category-select');
    const addBtn = document.getElementById('add-btn');
    const shoppingList = document.getElementById('shopping-list');
    const totalPriceEl = document.getElementById('total-price');
    const completedPriceEl = document.getElementById('completed-price');
    const suggestionsContainer = document.getElementById('suggestions-container');
    const mainScroll = document.getElementById('main-scroll');
    const micBtn = document.getElementById('mic-btn');

    // Bottom Navigation Bar
    const mainNavbar = document.getElementById('main-navbar');
    const navItems = document.querySelectorAll('.nav-item');

    // Memo Elements
    const memoTextarea = document.getElementById('memo-textarea');

    // Bottom Sheet Elements
    const menuTriggerBtn = document.getElementById('menu-trigger-btn');
    const sheetOverlay = document.getElementById('sheet-overlay');
    const bottomSheet = document.getElementById('bottom-sheet');
    const sheetHeader = document.getElementById('sheet-header');
    
    // Bottom Sheet Menu Actions
    const optSearch = document.getElementById('opt-search');
    const optRename = document.getElementById('opt-rename');
    const optShare = document.getElementById('opt-share');
    const optEditCheckedName = document.getElementById('opt-edit-checked-name');
    const optEditCheckedPrice = document.getElementById('opt-edit-checked-price');
    const optUncheckAll = document.getElementById('opt-uncheck-all');
    const optCheckAll = document.getElementById('opt-check-all');
    const optDeleteAll = document.getElementById('opt-delete-all');

    // Retail Calculator Elements
    const retailView = document.getElementById('retail-view');
    const retailTriggerBtn = document.getElementById('retail-trigger-btn');
    const optRetailCalc = document.getElementById('opt-retail-calc');
    const optMoveCrossed = document.getElementById('opt-move-crossed');
    const moveCrossedBadge = document.getElementById('move-crossed-badge');
    const optDuplicateList = document.getElementById('opt-duplicate-list');
    const optBudgetLimit = document.getElementById('opt-budget-limit');
    const budgetProgressContainer = document.getElementById('budget-progress-container');
    const retailBackBtn = document.getElementById('retail-back-btn');
    const retailListSubtitle = document.getElementById('retail-list-subtitle');
    const retailProfitInput = document.getElementById('retail-profit-input');
    const roundPills = document.querySelectorAll('.round-pill');
    const retailTotalItemsEl = document.getElementById('retail-total-items');
    const retailTotalModalEl = document.getElementById('retail-total-modal');
    const retailEstProfitEl = document.getElementById('retail-est-profit');
    const retailListEl = document.getElementById('retail-list');

    let retailSettings = JSON.parse(localStorage.getItem('grocify_retail_settings')) || {
        profitPercent: 20,
        roundStep: 500
    };

    // Search Bar Elements
    const searchBarContainer = document.getElementById('search-bar-container');
    const searchItemsInput = document.getElementById('search-items-input');
    const closeSearchBtn = document.getElementById('close-search-btn');

    // Global Search Elements
    const openGlobalSearchBtn = document.getElementById('open-global-search-btn');
    const globalSearchView = document.getElementById('global-search-view');
    const globalSearchBackBtn = document.getElementById('global-search-back-btn');
    const globalSearchInput = document.getElementById('global-search-input');
    const globalSearchClearBtn = document.getElementById('global-search-clear-btn');
    const globalSearchMeta = document.getElementById('global-search-meta');
    const globalSearchSummary = document.getElementById('global-search-summary');
    const globalSearchResults = document.getElementById('global-search-results');

    // Custom Modal Elements
    const modalOverlay = document.getElementById('custom-modal-overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');
    const modalField1 = document.getElementById('modal-field-1');
    const modalLabel1 = document.getElementById('modal-label-1');
    const modalInput = document.getElementById('modal-input');
    const modalField2 = document.getElementById('modal-field-2');
    const modalLabel2 = document.getElementById('modal-label-2');
    const modalInputSecondary = document.getElementById('modal-input-secondary');
    const modalCancelBtn = document.getElementById('modal-cancel-btn');
    const modalConfirmBtn = document.getElementById('modal-confirm-btn');

    // --- CUSTOM MODAL ENGINE ---
    const openCustomModal = ({
        title = 'Informasi',
        message = '',
        type = 'alert', // 'alert' | 'confirm' | 'prompt' | 'edit-item'
        defaultValue = '',
        placeholder = '',
        label1 = '',
        inputType = 'text',
        formatThousands = false,
        defaultValue2 = '',
        placeholder2 = '',
        label2 = '',
        confirmText = 'OK',
        cancelText = 'Batal',
        isDanger = false
    }) => {
        attachThousandSeparator(modalInput);
        attachThousandSeparator(modalInputSecondary);

        return new Promise((resolve) => {
            modalTitle.textContent = title;
            modalMessage.textContent = message;
            modalMessage.style.display = message ? 'block' : 'none';

            modalConfirmBtn.textContent = confirmText;
            modalConfirmBtn.classList.toggle('danger', isDanger);
            modalCancelBtn.textContent = cancelText;
            modalCancelBtn.style.display = (type === 'alert') ? 'none' : 'inline-flex';

            const isPromptLike = (type === 'prompt' || type === 'edit-item');
            const useThousands = Boolean(formatThousands);
            modalField1.style.display = isPromptLike ? 'flex' : 'none';
            modalField2.style.display = (type === 'edit-item') ? 'flex' : 'none';

            if (isPromptLike) {
                modalLabel1.textContent = label1;
                modalLabel1.style.display = label1 ? 'block' : 'none';
                modalInput.type = useThousands ? 'text' : inputType;
                modalInput.inputMode = (useThousands || inputType === 'number') ? 'numeric' : 'text';
                modalInput.placeholder = placeholder;
                modalInput.dataset.thousandSep = useThousands ? 'true' : 'false';
                modalInput.value = useThousands ? formatThousandValue(defaultValue) : defaultValue;
            } else {
                modalInput.dataset.thousandSep = 'false';
                modalInput.value = '';
            }

            if (type === 'edit-item') {
                modalLabel2.textContent = label2;
                modalLabel2.style.display = label2 ? 'block' : 'none';
                modalInputSecondary.type = 'text';
                modalInputSecondary.inputMode = 'numeric';
                modalInputSecondary.placeholder = placeholder2;
                modalInputSecondary.dataset.thousandSep = 'true';
                modalInputSecondary.value = formatThousandValue(defaultValue2);
            } else {
                modalInputSecondary.dataset.thousandSep = 'false';
                modalInputSecondary.value = '';
            }

            modalOverlay.classList.add('show');

            let focusTimer = null;
            if (isPromptLike) {
                const targetInput = (type === 'edit-item') ? modalInputSecondary : modalInput;
                targetInput.focus({ preventScroll: true });
                focusTimer = setTimeout(() => {
                    targetInput.focus({ preventScroll: true });
                    if (targetInput.value !== '') targetInput.select();
                }, 60);
            }

            const finish = (result) => {
                if (focusTimer) clearTimeout(focusTimer);
                modalInput.blur();
                modalInputSecondary.blur();
                modalOverlay.classList.remove('show');
                modalConfirmBtn.removeEventListener('click', onConfirm);
                modalCancelBtn.removeEventListener('click', onCancel);
                modalOverlay.removeEventListener('click', onOverlayClick);
                modalInput.removeEventListener('keydown', onKeyDown1);
                modalInputSecondary.removeEventListener('keydown', onKeyDown2);

                if (isPromptLike) {
                    const resetScroll = () => {
                        window.scrollTo(0, 0);
                        document.documentElement.scrollTop = 0;
                        document.body.scrollTop = 0;
                        const detailEl = document.getElementById('detail-view');
                        if (detailEl) detailEl.scrollTop = 0;
                    };
                    resetScroll();
                    requestAnimationFrame(resetScroll);
                    setTimeout(resetScroll, 200);
                }

                resolve(result);
            };

            const onConfirm = () => {
                if (type === 'edit-item') {
                    // Titik dibersihkan otomatis agar pemanggil parseInt() tetap menerima angka murni (50000)
                    finish({
                        name: modalInput.value,
                        price: modalInputSecondary.value.replace(/[^\d]/g, '')
                    });
                } else if (type === 'prompt') {
                    finish(
                        useThousands
                            ? modalInput.value.replace(/[^\d]/g, '')
                            : modalInput.value
                    );
                } else {
                    finish(true);
                }
            };

            const onCancel = () => {
                finish(isPromptLike ? null : false);
            };

            const onOverlayClick = (e) => {
                if (e.target === modalOverlay) {
                    if (type === 'alert') onConfirm();
                    else onCancel();
                }
            };

            const onKeyDown1 = (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    if (type === 'edit-item') modalInputSecondary.focus({ preventScroll: true });
                    else onConfirm();
                }
            };

            const onKeyDown2 = (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    onConfirm();
                }
            };

            modalConfirmBtn.addEventListener('click', onConfirm);
            modalCancelBtn.addEventListener('click', onCancel);
            modalOverlay.addEventListener('click', onOverlayClick);
            modalInput.addEventListener('keydown', onKeyDown1);
            modalInputSecondary.addEventListener('keydown', onKeyDown2);
        });
    };

    const showAlert = (title, message) => {
        return openCustomModal({ title, message, type: 'alert', confirmText: 'Mengerti' });
    };

    const showConfirm = (title, message, confirmText = 'Ya', isDanger = false) => {
        return openCustomModal({ title, message, type: 'confirm', confirmText, isDanger });
    };

    const showPrompt = (title, message, options = {}) => {
        return openCustomModal({ title, message, type: 'prompt', confirmText: 'Simpan', ...options });
    };

    const showEditItemModal = (currentName, currentPrice) => {
        return openCustomModal({
            title: 'Edit Barang',
            type: 'edit-item',
            label1: 'Nama Barang',
            defaultValue: currentName,
            placeholder: 'Masukkan nama barang...',
            label2: 'Harga Satuan (Rp)',
            defaultValue2: currentPrice > 0 ? currentPrice : '',
            placeholder2: 'Contoh: 15.000',
            confirmText: 'Simpan'
        });
    };

    const categories = ["Umum", "Sayuran & Buah", "Daging & Ikan", "Bumbu Dapur", "Minuman", "Kebersihan"];

    // Map Palet Warna Tema (Dark & Light)
    const themeColors = {
        'default': '#00e676',
        'ocean': '#00b0ff',
        'sapphire': '#2979ff',
        'lavender': '#b400ff',
        'permen': '#ff4081',
        'sunset': '#ff6d00',
        'rosegold': '#e5a9a9',
        'light-nordic': '#5b7c99',
        'light-citrus': '#ff9800',
        'light-cotton': '#f48fb1',
        'light-mint': '#20b2aa'
    };

    // --- State Management ---
    let appData = JSON.parse(localStorage.getItem('grocify_app_data')) || [];
    let itemHistory = JSON.parse(localStorage.getItem('grocify_history')) || [];
    let currentListId = null;
    let filterQuery = ""; 
    let currentActiveTab = "dashboard";

    // --- ENGINES: THEME SYSTEM ---
    const applyTheme = (themeName) => {
        const color = themeColors[themeName] || themeColors.default;
        document.documentElement.style.setProperty('--primary-color', color);
        localStorage.setItem('grocify_theme', themeName);
        
        const isLight = themeName.startsWith('light-');
        document.body.classList.toggle('light-theme', isLight);

        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', isLight ? '#ffffff' : '#1e1e1e');
        }
        
        document.querySelectorAll('.theme-tile').forEach(tile => {
            tile.classList.toggle('active', tile.getAttribute('data-theme') === themeName);
        });
    };
    
    const savedTheme = localStorage.getItem('grocify_theme') || 'default';
    applyTheme(savedTheme);

    document.querySelectorAll('.theme-tile').forEach(tile => {
        tile.addEventListener('click', () => {
            const selectedTheme = tile.getAttribute('data-theme');
            applyTheme(selectedTheme);
        });
    });

    // --- ENGINES: AUTO-SAVE CATATAN MEMO ---
    memoTextarea.value = localStorage.getItem('grocify_memo') || '';
    memoTextarea.addEventListener('input', (e) => {
        localStorage.setItem('grocify_memo', e.target.value);
    });

    // --- ENGINES: NAVBAR NAVIGATION SWITCHER ---
    const switchTab = (tabName, isPopStateTriggered = false) => {
        if (!isPopStateTriggered && currentActiveTab !== tabName) {
            if (tabName !== 'dashboard') {
                if (currentActiveTab === 'dashboard') {
                    window.history.pushState({ tab: tabName }, '');
                } else {
                    window.history.replaceState({ tab: tabName }, '');
                }
            }
        }

        currentActiveTab = tabName;
        navItems.forEach(item => {
            item.classList.toggle('active', item.getAttribute('data-tab') === tabName);
        });

        dashboardView.style.display = (tabName === 'dashboard') ? 'flex' : 'none';
        memoView.style.display = (tabName === 'memo') ? 'flex' : 'none';
        if (settingsView) {
            settingsView.style.display = (tabName === 'settings') ? 'flex' : 'none';
        }

        if (tabName === 'settings' && typeof renderMonthlySummary === 'function') {
            renderMonthlySummary();
        }
    };

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const tabTarget = item.getAttribute('data-tab');
            if (tabTarget === 'dashboard' && currentActiveTab !== 'dashboard') {
                window.history.back();
            } else {
                switchTab(tabTarget);
            }
        });
    });

    // --- DATA SAVE CONTROLLER ---
    const saveAppData = () => {
        localStorage.setItem('grocify_app_data', JSON.stringify(appData));
    };

    const saveToHistory = (text) => {
        const cleanText = text.trim();
        const isExist = itemHistory.some(h => h.toLowerCase() === cleanText.toLowerCase());
        if (!isExist && cleanText !== '') {
            itemHistory.push(cleanText);
            localStorage.setItem('grocify_history', JSON.stringify(itemHistory));
        }
    };

    const getItemStatus = (item) => {
        if (item.status === 'checked' || item.status === 'crossed' || item.status === 'pending') {
            return item.status;
        }
        return item.completed ? 'checked' : 'pending';
    };

    // --- HELPER PEMISAH RIBUAN INPUT HARGA (ID) ---
    const formatThousandValue = (val) => {
        const digits = String(val ?? '').replace(/[^\d]/g, '');
        if (digits === '') return '';
        const normalized = digits.replace(/^0+(?=\d)/, '');
        return normalized.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    };

    const parseThousandValue = (val) => {
        const digits = String(val ?? '').replace(/[^\d]/g, '');
        return digits === '' ? 0 : (parseInt(digits, 10) || 0);
    };

    const getCaretPositionForDigits = (formatted, targetDigits) => {
        if (targetDigits <= 0) return 0;
        let seen = 0;
        for (let i = 0; i < formatted.length; i++) {
            if (/\d/.test(formatted[i])) {
                seen++;
                if (seen >= targetDigits) return i + 1;
            }
        }
        return formatted.length;
    };

    const attachThousandSeparator = (inputEl, alwaysOn = false) => {
        if (!inputEl) return;
        if (alwaysOn) {
            inputEl.type = 'text';
            inputEl.inputMode = 'numeric';
            inputEl.dataset.thousandSep = 'true';
        }
        if (inputEl.dataset.thousandBound === 'true') return;
        inputEl.dataset.thousandBound = 'true';

        // Jaga agar tombol Backspace tepat setelah titik (.) tidak terasa macet
        inputEl.addEventListener('keydown', (e) => {
            if (inputEl.dataset.thousandSep !== 'true' || e.key !== 'Backspace') return;

            const start = inputEl.selectionStart;
            const end = inputEl.selectionEnd;
            if (start === null || end === null || start !== end || start <= 1) return;

            const val = inputEl.value;
            if (val[start - 1] !== '.') return;

            e.preventDefault();
            const updatedRaw = val.slice(0, start - 2) + val.slice(start);
            const digitsOnly = updatedRaw.replace(/[^\d]/g, '');
            const normalized = digitsOnly.replace(/^0+(?=\d)/, '');
            const removedLeading = digitsOnly.length - normalized.length;
            const digitsBeforeRaw = val.slice(0, start - 2).replace(/[^\d]/g, '').length;
            const targetDigits = Math.max(0, digitsBeforeRaw - removedLeading);

            const formatted = formatThousandValue(updatedRaw);
            inputEl.value = formatted;
            const nextCaret = getCaretPositionForDigits(formatted, targetDigits);
            try {
                inputEl.setSelectionRange(nextCaret, nextCaret);
            } catch (_) {}
        });

        // Format otomatis saat mengetik atau menempel angka (paste), kursor tetap stabil
        inputEl.addEventListener('input', () => {
            if (inputEl.dataset.thousandSep !== 'true') return;

            const raw = inputEl.value;
            const formatted = formatThousandValue(raw);
            if (raw === formatted) return;

            const pos = inputEl.selectionStart ?? raw.length;
            const digitsOnly = raw.replace(/[^\d]/g, '');
            const normalized = digitsOnly.replace(/^0+(?=\d)/, '');
            const removedLeading = digitsOnly.length - normalized.length;
            const digitsBeforeRaw = raw.slice(0, pos).replace(/[^\d]/g, '').length;
            const targetDigits = Math.max(0, digitsBeforeRaw - removedLeading);

            inputEl.value = formatted;
            const nextCaret = getCaretPositionForDigits(formatted, targetDigits);
            try {
                inputEl.setSelectionRange(nextCaret, nextCaret);
            } catch (_) {}
        });
    };

    const formatRupiah = (num) => {
        return 'Rp ' + new Intl.NumberFormat('id-ID').format(num);
    };

    const formatDate = (timestamp) => {
        const d = new Date(parseInt(timestamp));
        const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

        const dayName = days[d.getDay()];
        const day = d.getDate();
        const monthName = months[d.getMonth()];
        const year = d.getFullYear();

        let hours = d.getHours();
        const minutes = String(d.getMinutes()).padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        const hoursStr = String(hours).padStart(2, '0');

        return `${dayName} ${day} ${monthName} ${year}, ${hoursStr}:${minutes} ${ampm}`;
    };

    const escapeHTML = (str) => {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    };

    // --- RINGKASAN TOTAL MODAL BELANJA PER BULAN ---
    const monthlySummaryCard = document.getElementById('monthly-summary-card');
    let selectedSummaryMonth = '';

    const getMonthKeyFromTimestamp = (rawId) => {
        const ts = parseInt(rawId, 10);
        if (!Number.isFinite(ts) || ts <= 0) return null;
        const d = new Date(ts);
        if (Number.isNaN(d.getTime())) return null;
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    };

    const getCurrentMonthKey = () => {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    };

    const getPreviousMonthKey = (monthKey) => {
        const [year, month] = monthKey.split('-').map(Number);
        const prev = new Date(year, month - 2, 1);
        return `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, '0')}`;
    };

    const formatMonthKeyLabel = (monthKey) => {
        const [year, month] = monthKey.split('-').map(Number);
        const d = new Date(year, month - 1, 1);
        return d.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
    };

    const renderMonthlySummary = () => {
        if (!monthlySummaryCard) return;

        if (!Array.isArray(appData) || appData.length === 0) {
            monthlySummaryCard.style.display = 'flex';
            monthlySummaryCard.innerHTML = `
                <div class="monthly-summary-empty">
                    Belum ada data belanja untuk diringkas.
                </div>
            `;
            return;
        }

        const monthlyMap = {};
        const currentMonthKey = getCurrentMonthKey();

        appData.forEach(list => {
            const monthKey = getMonthKeyFromTimestamp(list.id) || currentMonthKey;
            if (!monthlyMap[monthKey]) {
                monthlyMap[monthKey] = {
                    totalBudget: 0,
                    totalPurchased: 0,
                    listCount: 0,
                    activeItemCount: 0
                };
            }

            monthlyMap[monthKey].listCount += 1;

            (list.items || []).forEach(item => {
                const status = getItemStatus(item);
                if (status === 'crossed') return;

                const subTotal = (parseInt(item.price, 10) || 0) * (parseInt(item.qty, 10) || 1);
                monthlyMap[monthKey].totalBudget += subTotal;
                monthlyMap[monthKey].activeItemCount += 1;
                if (status === 'checked') {
                    monthlyMap[monthKey].totalPurchased += subTotal;
                }
            });
        });

        // Pastikan bulan berjalan selalu tersedia di dropdown
        if (!monthlyMap[currentMonthKey]) {
            monthlyMap[currentMonthKey] = {
                totalBudget: 0,
                totalPurchased: 0,
                listCount: 0,
                activeItemCount: 0
            };
        }

        const availableMonths = Object.keys(monthlyMap).sort((a, b) => b.localeCompare(a));

        if (!selectedSummaryMonth || !availableMonths.includes(selectedSummaryMonth)) {
            selectedSummaryMonth = currentMonthKey;
        }

        const stats = monthlyMap[selectedSummaryMonth];
        const prevKey = getPreviousMonthKey(selectedSummaryMonth);
        const prevStats = monthlyMap[prevKey];

        let trendBadgeHTML = '';
        if (!isSellPriceMode && prevStats && prevStats.totalBudget > 0 && stats.totalBudget > 0) {
            const diff = stats.totalBudget - prevStats.totalBudget;
            const pct = Math.round((Math.abs(diff) / prevStats.totalBudget) * 100);
            if (diff > 0) {
                trendBadgeHTML = `<span class="monthly-trend-pill is-up">+${pct}% vs bulan lalu</span>`;
            } else if (diff < 0) {
                trendBadgeHTML = `<span class="monthly-trend-pill is-down">-${pct}% vs bulan lalu</span>`;
            } else {
                trendBadgeHTML = `<span class="monthly-trend-pill is-same">Sama dgn bulan lalu</span>`;
            }
        }

        const optionsHTML = availableMonths
            .map(key => `<option value="${key}" ${key === selectedSummaryMonth ? 'selected' : ''}>${formatMonthKeyLabel(key)}</option>`)
            .join('');

        monthlySummaryCard.style.display = 'flex';
        monthlySummaryCard.innerHTML = `
            <div class="monthly-summary-top">
                <span class="monthly-summary-label">Total Modal Bulanan</span>
                <select id="monthly-summary-select" class="monthly-summary-select" aria-label="Pilih bulan ringkasan">
                    ${optionsHTML}
                </select>
            </div>
            <div class="monthly-summary-main">
                <span class="monthly-summary-total">${isSellPriceMode ? '••••••' : formatRupiah(stats.totalBudget)}</span>
                ${trendBadgeHTML}
            </div>
            <div class="monthly-summary-meta">
                <span><strong>${stats.listCount}</strong> Daftar • <strong>${stats.activeItemCount}</strong> Barang</span>
                <span>Dibeli: <strong>${isSellPriceMode ? '••••••' : formatRupiah(stats.totalPurchased)}</strong></span>
            </div>
        `;

        const monthSelect = document.getElementById('monthly-summary-select');
        if (monthSelect) {
            monthSelect.addEventListener('change', (e) => {
                selectedSummaryMonth = e.target.value;
                renderMonthlySummary();
            });
        }
    };

    // --- DASHBOARD RENDERING ---
    const renderDashboard = () => {
        renderMonthlySummary();
        listsContainer.innerHTML = '';
        if (appData.length === 0) {
            listsContainer.innerHTML = `<p style="text-align:center; color: var(--text-secondary); margin-top: 40px; font-size: 14px;">Belum ada daftar belanja. Buat satu di atas!</p>`;
            return;
        }

        appData.forEach(list => {
            const activeItems = list.items.filter(i => getItemStatus(i) !== 'crossed');
            const crossedItems = list.items.length - activeItems.length;
            const totalItems = activeItems.length;
            const completedItems = activeItems.filter(i => getItemStatus(i) === 'checked').length;
            const totalBudget = activeItems.reduce((acc, curr) => acc + ((parseInt(curr.price) || 0) * (parseInt(curr.qty) || 1)), 0);
            const budgetInfo = isSellPriceMode ? null : getBudgetState(totalBudget, parseInt(list.budgetLimit, 10) || 0);
            const budgetMiniHTML = budgetInfo ? `
                <div class="card-budget-mini">
                    <div class="card-budget-mini-meta">
                        <span>Target ${formatRupiah(budgetInfo.limit)}</span>
                        <span class="${budgetInfo.stateClass}">${budgetInfo.percentLabel}</span>
                    </div>
                    <div class="card-budget-mini-track">
                        <div class="card-budget-mini-fill ${budgetInfo.stateClass}" style="width: ${budgetInfo.percentClamped}%;"></div>
                    </div>
                </div>
            ` : '';

            const card = document.createElement('div');
            card.className = 'list-card';
            card.innerHTML = `
                <div class="list-card-header">
                    <div class="list-card-title-area">
                        <span class="list-card-title">${escapeHTML(list.name)}</span>
                        <span class="list-card-date">${ICONS.calendar} ${formatDate(list.id)}</span>
                    </div>
                </div>
                <div class="list-card-stats">
                    <div class="stat-item">${ICONS.box} ${completedItems}/${totalItems} Selesai</div>
                    <div class="stat-item">${ICONS.wallet} ${isSellPriceMode ? '••••••' : formatRupiah(totalBudget)}</div>
                    ${crossedItems > 0 ? `<div class="stat-item stat-crossed">${ICONS.x} ${crossedItems} Dicoret</div>` : ''}
                </div>
                ${budgetMiniHTML}
                <div class="list-card-actions">
                    <button class="btn-open" onclick="openList('${list.id}')">Buka Daftar</button>
                    <button class="btn-duplicate-list" onclick="duplicateList('${list.id}', event)" aria-label="Duplikat daftar" title="Duplikat daftar (Restok)">${ICONS.copy}</button>
                    <button class="btn-share-list" onclick="shareList('${list.id}')" aria-label="Bagikan">${ICONS.whatsapp}</button>
                    <button class="btn-delete-list" onclick="deleteList('${list.id}')" aria-label="Hapus">${ICONS.trash}</button>
                </div>
            `;
            listsContainer.appendChild(card);
        });
    };

    createListBtn.addEventListener('click', () => {
        const name = newListInput.value.trim();
        if(name !== '') {
            appData.unshift({ id: Date.now().toString(), name: name, items: [] });
            saveAppData();
            newListInput.value = '';
            renderDashboard();
        }
    });

    window.deleteList = async (id) => {
        const confirmed = await showConfirm(
            'Hapus Daftar Belanja?',
            'Daftar ini beserta seluruh barang di dalamnya akan dihapus secara permanen.',
            'Hapus',
            true
        );
        if (confirmed) {
            appData = appData.filter(list => list.id !== id);
            saveAppData();
            renderDashboard();
        }
    };

    // --- MANAGEMENT NAVIGASI HALAMAN DETAIL ---
    window.openList = (id) => {
        currentListId = id;
        const currentList = appData.find(l => l.id === id);
        if (!currentList) return;

        currentListTitle.textContent = currentList.name;
        
        filterQuery = "";
        searchItemsInput.value = "";
        searchBarContainer.style.display = 'none';

        dashboardView.style.display = 'none';
        memoView.style.display = 'none';
        if (settingsView) settingsView.style.display = 'none';
        mainNavbar.style.display = 'none'; 
        detailView.style.display = 'flex';
        renderDetailList();

        window.history.pushState({ view: 'detail_page' }, '');
    };

    const closeDetailView = (isPopStateTriggered = false) => {
        currentListId = null;
        detailView.style.display = 'none';
        
        dashboardView.style.display = (currentActiveTab === 'dashboard') ? 'flex' : 'none';
        memoView.style.display = (currentActiveTab === 'memo') ? 'flex' : 'none';
        if (settingsView) {
            settingsView.style.display = (currentActiveTab === 'settings') ? 'flex' : 'none';
        }
        
        mainNavbar.style.display = 'flex';
        
        if (!isPopStateTriggered) {
            window.history.back();
        }
        renderDashboard();
    };

    backBtn.addEventListener('click', () => closeDetailView(false));

    window.addEventListener('popstate', (event) => {
        if (retailView.style.display === 'flex') {
            closeRetailView();
        } else if (globalSearchView.style.display === 'flex') {
            closeGlobalSearchView(true);
        } else if (detailView.style.display === 'flex') {
            closeDetailView(true);
        } else {
            if (event.state && event.state.tab) {
                switchTab(event.state.tab, true);
            } else {
                switchTab('dashboard', true);
            }
        }
    });

    // --- SHARE LOGIC VIA WA ---
    window.shareList = async (id) => {
        const listToShare = appData.find(l => l.id === id);
        if (!listToShare || listToShare.items.length === 0) { 
            await showAlert('Daftar Kosong', 'Tambahkan minimal satu barang sebelum membagikan daftar ini.');
            return; 
        }

        let waText = `*Daftar: ${listToShare.name}*\n_Dibuat: ${formatDate(listToShare.id)}_\n\n`;
        let totalAnggaran = 0;
        let totalDibeli = 0;
        
        const itemsWithIndex = listToShare.items.map(item => {
            const itemPrice = parseInt(item.price) || 0;
            const itemQty = parseInt(item.qty) || 1;
            const subTotal = itemPrice * itemQty;
            const status = getItemStatus(item);

            if (status !== 'crossed') totalAnggaran += subTotal;
            if (status === 'checked') totalDibeli += subTotal;

            return {
                ...item,
                price: itemPrice,
                qty: itemQty,
                status,
                category: item.category || 'Umum'
            };
        });
        
        categories.forEach(category => {
            const catItems = itemsWithIndex.filter(item => item.category === category);
            if (catItems.length > 0) {
                waText += `*_${category}_*\n`;
                catItems.forEach((item) => {
                    const statusIcon = item.status === 'checked' ? '✅' : item.status === 'crossed' ? '❌' : '';
                    const priceText = item.price > 0 ? ` - ${formatRupiah(item.price * item.qty)}` : '';
                    const noteText = item.note ? ` [${item.note}]` : '';
                    const lineContent = `${item.text.trim()} (${item.qty} ${item.unit || 'Pcs'})${noteText}${priceText}`;

                    waText += item.status === 'crossed'
                        ? `- ~${lineContent}~ ${statusIcon}\n`
                        : `- ${lineContent} ${statusIcon}\n`;
                });
                waText += `\n`;
            }
        });

        waText += `-----------------------\n*Total Estimasi:* ${formatRupiah(totalAnggaran)}\n*Sudah Dibeli:* ${formatRupiah(totalDibeli)}\n`;
        const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(waText)}`;
        window.open(waUrl, '_blank');
    };

    // --- DETAIL LIST RENDER ENGINE ---
    const getCategoryIcon = (category) => {
        if (category === 'Sayuran & Buah') return ICONS.catSayur;
        if (category === 'Daging & Ikan') return ICONS.catDaging;
        if (category === 'Bumbu Dapur') return ICONS.catBumbu;
        if (category === 'Minuman') return ICONS.catMinuman;
        if (category === 'Kebersihan') return ICONS.catBersih;
        return ICONS.catUmum;
    };

    // --- INDIKATOR NAIK / TURUN HARGA BELI ---
    const normalizePriceKey = (text, unit) => {
        const cleanText = String(text || '').trim().toLowerCase().replace(/\s+/g, ' ');
        const cleanUnit = String(unit || 'Pcs').trim().toLowerCase();
        return `${cleanText}||${cleanUnit}`;
    };

    const buildPreviousPriceMap = (targetListId) => {
        const targetTs = parseInt(targetListId, 10) || 0;
        const priceMap = new Map();

        const olderLists = appData
            .filter(l => String(l.id) !== String(targetListId) && (parseInt(l.id, 10) || 0) < targetTs)
            .sort((a, b) => (parseInt(b.id, 10) || 0) - (parseInt(a.id, 10) || 0));

        for (const list of olderLists) {
            if (!Array.isArray(list.items)) continue;
            for (const item of list.items) {
                const status = getItemStatus(item);
                const price = parseInt(item.price, 10) || 0;
                if (status === 'crossed' || price <= 0) continue;

                const key = normalizePriceKey(item.text, item.unit);
                if (!priceMap.has(key)) {
                    priceMap.set(key, {
                        price: price,
                        listName: list.name,
                        listId: list.id
                    });
                }
            }
        }
        return priceMap;
    };

    const getPriceTrendBadgeHTML = (item, prevPriceMap) => {
        if (getItemStatus(item) === 'crossed') return '';

        const key = normalizePriceKey(item.text, item.unit);
        const prev = prevPriceMap.get(key);
        if (!prev) return '';

        const currentPrice = parseInt(item.price, 10) || 0;
        const unitLabel = escapeHTML(item.unit || 'Pcs');
        const perUnitSuffix = (parseInt(item.qty, 10) || 1) > 1 ? `/${unitLabel}` : '';
        const prevTooltip = `${formatRupiah(prev.price)}/${unitLabel} (${escapeHTML(prev.listName)})`;

        if (currentPrice <= 0) {
            return `<span class="price-trend-badge trend-ref" title="Belanja sebelumnya: ${prevTooltip}">Terakhir ${formatRupiah(prev.price)}${perUnitSuffix}</span>`;
        }

        const diff = currentPrice - prev.price;
        if (diff > 0) {
            return `<span class="price-trend-badge trend-up" title="Sebelumnya ${prevTooltip}">▲ Naik ${formatRupiah(diff)}${perUnitSuffix}</span>`;
        }
        if (diff < 0) {
            return `<span class="price-trend-badge trend-down" title="Sebelumnya ${prevTooltip}">▼ Turun ${formatRupiah(Math.abs(diff))}${perUnitSuffix}</span>`;
        }

        return '';
    };

    const renderDetailList = () => {
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList) return;

        shoppingList.innerHTML = ''; 
        let totalAnggaran = 0;
        let totalDibeli = 0;

        currentList.items.forEach(item => {
            const subTotal = (parseInt(item.price) || 0) * (parseInt(item.qty) || 1);
            const status = getItemStatus(item);
            if (status !== 'crossed') totalAnggaran += subTotal;
            if (status === 'checked') totalDibeli += subTotal;
        });

        if (isSellPriceMode) {
            totalPriceEl.textContent = '••••••';
            completedPriceEl.textContent = '••••••';
            if (budgetProgressContainer) budgetProgressContainer.style.display = 'none';
        } else {
            totalPriceEl.textContent = formatRupiah(totalAnggaran);
            completedPriceEl.textContent = formatRupiah(totalDibeli);
            renderBudgetProgress(currentList, totalAnggaran);
        }
        updateMoveCrossedBadge();

        const prevPriceMap = isSellPriceMode ? null : buildPreviousPriceMap(currentList.id);

        const itemsWithIndex = currentList.items.map((item, index) => ({
            ...item,
            price: parseInt(item.price) || 0,
            qty: parseInt(item.qty) || 1,
            category: item.category || 'Umum',
            originalIndex: index
        }));

        const filteredItems = itemsWithIndex.filter(item => {
            if (isSellPriceMode && getItemStatus(item) === 'crossed') return false;
            return item.text.toLowerCase().includes(filterQuery.toLowerCase());
        });

        if (filteredItems.length === 0) {
            const emptyMsg = filterQuery
                ? 'Barang tidak ditemukan.'
                : (isSellPriceMode
                    ? 'Belum ada barang aktif untuk dicek harganya.'
                    : 'Daftar masih kosong. Tambah barang di bawah!');
            shoppingList.innerHTML = `<p style="text-align:center; color: var(--text-secondary); margin-top: 32px; font-size: 13.5px;">${emptyMsg}</p>`;
            return;
        }

        categories.forEach(category => {
            const catItems = filteredItems.filter(item => item.category === category);
            if (catItems.length > 0) {
                const header = document.createElement('h3');
                header.className = 'category-header';
                header.innerHTML = `${getCategoryIcon(category)} ${category}`;
                shoppingList.appendChild(header);

                catItems.forEach(item => {
                    const status = getItemStatus(item);

                    if (isSellPriceMode) {
                        const sellInfo = getItemSellingInfo(item);
                        const unitLabel = escapeHTML(item.unit || 'Pcs');
                        const li = document.createElement('li');
                        li.className = 'list-item sell-mode-item';
                        li.setAttribute('onclick', `editItemSellPrice(${item.originalIndex})`);

                        const metaText = `Satuan: ${unitLabel}${item.note ? ` • ${escapeHTML(item.note)}` : ''}`;
                        const tagHTML = sellInfo.isCustom
                            ? `<span class="sell-price-tag">Harga Tetap</span>`
                            : '';

                        const priceMainHTML = sellInfo.mainSellPrice > 0
                            ? `<span class="sell-price-main">${formatRupiah(sellInfo.mainSellPrice)}<small class="sell-price-unit">/${unitLabel}</small></span>`
                            : `<span class="sell-price-main is-empty">Belum diatur</span>`;

                        const priceSubHTML = sellInfo.retailSellPrice > 0
                            ? `<span class="sell-price-sub">Eceran ~${formatRupiah(sellInfo.retailSellPrice)}/pcs (isi ${sellInfo.packSize})</span>`
                            : '';

                        li.innerHTML = `
                            <div class="sell-item-left">
                                <span class="sell-item-name">${escapeHTML(item.text)}</span>
                                <span class="sell-item-meta">
                                    <span>${metaText}</span>
                                    ${tagHTML}
                                </span>
                            </div>
                            <div class="sell-item-price-box">
                                ${priceMainHTML}
                                ${priceSubHTML}
                            </div>
                        `;
                        shoppingList.appendChild(li);
                        return;
                    }

                    const li = document.createElement('li');
                    li.className = `list-item ${status === 'checked' ? 'completed' : status === 'crossed' ? 'crossed' : ''}`.trim();
                    const displayPrice = item.price > 0 ? formatRupiah(item.price * item.qty) : '';
                    const priceTrendBadge = getPriceTrendBadgeHTML(item, prevPriceMap);
                    const checkboxIcon = status === 'checked' ? ICONS.check : status === 'crossed' ? ICONS.x : '';

                    li.innerHTML = `
                        <div class="item-left" onclick="toggleComplete(${item.originalIndex})">
                            <div class="checkbox">${checkboxIcon}</div>
                            <div class="item-info">
                                <span class="item-text">${escapeHTML(item.text)}</span>
                                ${(displayPrice || priceTrendBadge) ? `
                                    <div class="item-price-row">
                                        ${displayPrice ? `<span class="item-price">${displayPrice}</span>` : ''}
                                        ${priceTrendBadge}
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                        <div class="item-right-controls">
                            <div class="item-qty-unit-group">
                                <div class="qty-container">
                                    <button class="qty-btn" onclick="changeQty(${item.originalIndex}, -1)" aria-label="Kurangi jumlah">${ICONS.minus}</button>
                                    <span class="qty-val">${item.qty}</span>
                                    <button class="qty-btn" onclick="changeQty(${item.originalIndex}, 1)" aria-label="Tambah jumlah">${ICONS.plus}</button>
                                </div>
                                <select class="unit-select" onchange="changeUnit(${item.originalIndex}, this.value)" aria-label="Satuan">
                                    <option value="Pcs" ${item.unit === 'Pcs' ? 'selected' : ''}>Pcs</option>
                                    <option value="Lusin" ${item.unit === 'Lusin' ? 'selected' : ''}>Lusin</option>
                                    <option value="GT" ${item.unit === 'GT' ? 'selected' : ''}>GT</option>
                                    <option value="Bks" ${item.unit === 'Bks' ? 'selected' : ''}>Bks</option>
                                    <option value="Pak" ${item.unit === 'Pak' ? 'selected' : ''}>Pak</option>
                                    <option value="Dus" ${item.unit === 'Dus' ? 'selected' : ''}>Dus</option>
                                    <option value="Kotak" ${item.unit === 'Kotak' ? 'selected' : ''}>Kotak</option>
                                    <option value="Box" ${item.unit === 'Box' ? 'selected' : ''}>Box</option>
                                    <option value="Klg" ${item.unit === 'Klg' ? 'selected' : ''}>Klg</option>
                                    <option value="Rim" ${item.unit === 'Rim' ? 'selected' : ''}>Rim</option>
                                    <option value="BTL" ${item.unit === 'BTL' ? 'selected' : ''}>BTL</option>
                                    <option value="Ren" ${item.unit === 'Ren' ? 'selected' : ''}>Ren</option>
                                    <option value="Bal" ${item.unit === 'Bal' ? 'selected' : ''}>Bal</option>
                                    <option value="Buah" ${item.unit === 'Buah' ? 'selected' : ''}>Buah</option>
                                    <option value="TPS" ${item.unit === 'TPS' ? 'selected' : ''}>TPS</option>
                                    <option value="Set" ${item.unit === 'Set' ? 'selected' : ''}>Set</option>
                                    <option value="Gros" ${item.unit === 'Gros' ? 'selected' : ''}>Gros</option>
                                    <option value="G" ${item.unit === 'G' ? 'selected' : ''}>G</option>
                                    <option value="Kg" ${item.unit === 'Kg' ? 'selected' : ''}>Kg</option>
                                    <option value="Ons" ${item.unit === 'Ons' ? 'selected' : ''}>Ons</option>
                                    <option value="Liter" ${item.unit === 'Liter' ? 'selected' : ''}>Liter</option>
                                </select>
                                <button class="note-btn ${item.note ? 'has-note' : ''}" onclick="editItemNote(${item.originalIndex})" aria-label="Keterangan barang">
                                    ${ICONS.note}
                                    ${item.note ? `<span class="note-text">${escapeHTML(item.note)}</span>` : ''}
                                </button>
                            </div>
                            <div class="item-action-btns">
                                <button class="edit-btn" onclick="editItem(${item.originalIndex})" aria-label="Edit barang">${ICONS.edit}</button>
                                <button class="delete-btn" onclick="deleteItem(${item.originalIndex})" aria-label="Hapus barang">${ICONS.trash}</button>
                            </div>
                        </div>
                    `;
                    shoppingList.appendChild(li);
                });
            }
        });
    };

    window.changeQty = (index, change) => {
        const currentList = appData.find(l => l.id === currentListId);
        if(!currentList || !currentList.items[index]) return;
        let currentQty = parseInt(currentList.items[index].qty) || 1;
        currentQty += change;
        if(currentQty < 1) currentQty = 1;
        currentList.items[index].qty = currentQty;
        saveAppData();
        renderDetailList();
    };

    window.changeUnit = (index, value) => {
        const currentList = appData.find(l => l.id === currentListId);
        if(!currentList || !currentList.items[index]) return;
        currentList.items[index].unit = value;
        saveAppData();
        renderDetailList();
    };

    const addItem = () => {
        if (!currentListId) return;
        const currentList = appData.find(l => l.id === currentListId);
        const text = itemInput.value.trim();
        const price = parseThousandValue(priceInput.value);
        const category = categorySelect.value;

        if (text !== '') {
            currentList.items.push({
                text: text,
                completed: false,
                status: 'pending',
                category: category,
                price: price,
                qty: 1,
                unit: 'Pcs',
                sellPrice: 0
            });
            saveAppData();
            saveToHistory(text);
            renderDetailList();

            itemInput.value = '';
            priceInput.value = '';
            suggestionsContainer.innerHTML = '';
            itemInput.focus({ preventScroll: true });
            setTimeout(() => { if (mainScroll) mainScroll.scrollTop = mainScroll.scrollHeight; }, 50);
        }
    };

    window.toggleComplete = (index) => {
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList || !currentList.items[index]) return;

        const item = currentList.items[index];
        const currentStatus = getItemStatus(item);

        if (currentStatus === 'pending') {
            item.status = 'checked';
            item.completed = true;
        } else if (currentStatus === 'checked') {
            item.status = 'crossed';
            item.completed = false;
        } else {
            item.status = 'pending';
            item.completed = false;
        }

        saveAppData();
        renderDetailList();
    };

    window.deleteItem = async (index) => {
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList || !currentList.items[index]) return;

        const itemName = currentList.items[index].text;
        const confirmed = await showConfirm(
            'Hapus Barang?',
            `Yakin ingin menghapus "${itemName}" dari daftar ini?`,
            'Hapus',
            true
        );

        if (confirmed) {
            currentList.items.splice(index, 1);
            saveAppData();
            renderDetailList();
        }
    };

    window.editItem = async (index) => {
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList || !currentList.items[index]) return;

        const item = currentList.items[index];
        const result = await showEditItemModal(item.text, parseInt(item.price) || 0);
        if (result !== null) {
            const cleanName = result.name.trim();
            if (cleanName !== '') {
                item.text = cleanName;
                saveToHistory(cleanName);
            }
            item.price = parseThousandValue(result.price);
            saveAppData();
            renderDetailList();
        }
    };

    window.editItemNote = async (index) => {
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList || !currentList.items[index]) return;

        const item = currentList.items[index];
        const newNote = await showPrompt(
            'Keterangan Barang',
            `Tambahkan catatan untuk "${item.text}" (kosongkan untuk menghapus):`,
            {
                defaultValue: item.note || '',
                placeholder: 'Cth: Kemasan 2L, warna merah, pedas...'
            }
        );

        if (newNote !== null) {
            item.note = newNote.trim();
            saveAppData();
            renderDetailList();
        }
    };

    // --- LOGIKA BOTTOM SHEET MENU ---
    const openBottomSheet = () => {
        sheetOverlay.classList.add('show');
        bottomSheet.classList.add('show');
        bottomSheet.style.height = "60vh"; 
    };

    const closeBottomSheet = () => {
        sheetOverlay.classList.remove('show');
        bottomSheet.classList.remove('show');
        bottomSheet.style.height = "";
    };

    menuTriggerBtn.addEventListener('click', openBottomSheet);
    sheetOverlay.addEventListener('click', closeBottomSheet);

    let isDragging = false;
    let startY, startHeight;

    sheetHeader.addEventListener('touchstart', (e) => {
        isDragging = true;
        startY = e.touches[0].pageY;
        startHeight = bottomSheet.getBoundingClientRect().height;
    });

    document.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const deltaY = e.touches[0].pageY - startY;
        const newHeight = startHeight - deltaY;
        const maxHeight = window.innerHeight * 0.78;

        if (newHeight <= maxHeight) {
            bottomSheet.style.height = `${newHeight}px`;
        }
    });

    document.addEventListener('touchend', () => {
        if (!isDragging) return;
        isDragging = false;
        const currentHeight = bottomSheet.getBoundingClientRect().height;
        const halfScreen = window.innerHeight * 0.35;

        if (currentHeight < halfScreen) {
            closeBottomSheet(); 
        } else if (currentHeight > window.innerHeight * 0.60) {
            bottomSheet.style.height = "75vh"; 
        } else {
            bottomSheet.style.height = "60vh"; 
        }
    });

    // --- ACTIONS DI DALAM BOTTOM SHEET ---
    optSearch.addEventListener('click', () => {
        closeBottomSheet();
        searchBarContainer.style.display = 'flex';
        searchItemsInput.focus();
    });

    searchItemsInput.addEventListener('input', (e) => {
        filterQuery = e.target.value;
        renderDetailList();
    });

    closeSearchBtn.addEventListener('click', () => {
        filterQuery = "";
        searchItemsInput.value = "";
        searchBarContainer.style.display = 'none';
        renderDetailList();
    });

    optRename.addEventListener('click', async () => {
        closeBottomSheet();
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList) return;

        const newName = await showPrompt(
            'Ganti Nama Daftar',
            'Masukkan nama baru untuk daftar belanja ini:',
            { defaultValue: currentList.name, placeholder: 'Nama daftar...' }
        );
        if (newName !== null && newName.trim() !== "") {
            currentList.name = newName.trim();
            currentListTitle.textContent = currentList.name;
            saveAppData();
        }
    });

    optShare.addEventListener('click', () => {
        closeBottomSheet();
        shareList(currentListId);
    });

    optEditCheckedName.addEventListener('click', async () => {
        closeBottomSheet();
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList) return;

        const checkedItems = currentList.items.filter(item => getItemStatus(item) === 'checked');
        if (checkedItems.length === 0) {
            await showAlert('Belum Ada Item Dicentang', 'Centang minimal satu barang terlebih dahulu untuk mengedit namanya.');
            return;
        }

        let isUpdated = false;
        if (checkedItems.length === 1) {
            const newName = await showPrompt(
                'Edit Nama Barang',
                'Ubah nama item yang dicentang:',
                { defaultValue: checkedItems[0].text, placeholder: 'Nama barang...' }
            );
            if (newName !== null && newName.trim() !== "") {
                checkedItems[0].text = newName.trim();
                saveToHistory(checkedItems[0].text);
                isUpdated = true;
            }
        } else {
            for (let i = 0; i < checkedItems.length; i++) {
                const item = checkedItems[i];
                const newName = await showPrompt(
                    `Edit Nama (${i + 1}/${checkedItems.length})`,
                    `Ubah nama untuk "${item.text}":`,
                    { defaultValue: item.text, placeholder: 'Nama barang...', cancelText: 'Lewati' }
                );
                if (newName !== null && newName.trim() !== "") {
                    item.text = newName.trim();
                    saveToHistory(item.text);
                    isUpdated = true;
                }
                if (i < checkedItems.length - 1) {
                    await new Promise(r => setTimeout(r, 120));
                }
            }
        }

        if (isUpdated) {
            saveAppData();
            renderDetailList();
        }
    });

    optEditCheckedPrice.addEventListener('click', async () => {
        closeBottomSheet();
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList) return;
        
        const checkedItems = currentList.items.filter(item => getItemStatus(item) === 'checked');
        if (checkedItems.length === 0) {
            await showAlert('Belum Ada Item Dicentang', 'Centang minimal satu barang terlebih dahulu untuk mengedit harganya.');
            return;
        }

        const inputPrice = await showPrompt(
            'Edit Harga Barang',
            `Masukkan harga satuan baru (Rp) untuk ${checkedItems.length} item yang dicentang:`,
            { inputType: 'number', placeholder: 'Contoh: 15.000' }
        );
        if (inputPrice !== null) {
            const newPrice = parseInt(inputPrice) || 0;
            checkedItems.forEach(item => {
                item.price = newPrice;
            });
            saveAppData();
            renderDetailList();
        }
    });

    optUncheckAll.addEventListener('click', () => {
        closeBottomSheet();
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList) return;
        currentList.items.forEach(item => {
            item.status = 'pending';
            item.completed = false;
        });
        saveAppData();
        renderDetailList();
    });

    optCheckAll.addEventListener('click', () => {
        closeBottomSheet();
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList) return;
        currentList.items.forEach(item => {
            item.status = 'checked';
            item.completed = true;
        });
        saveAppData();
        renderDetailList();
    });

    optDeleteAll.addEventListener('click', async () => {
        closeBottomSheet();
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList) return;

        const confirmed = await showConfirm(
            'Hapus Semua Item?',
            'Seluruh barang di dalam daftar ini akan dihapus dan tidak dapat dikembalikan.',
            'Hapus Semua',
            true
        );
        if (confirmed) {
            currentList.items = [];
            saveAppData();
            renderDetailList();
        }
    });

    // --- SUGGESTIONS & CLICKS CONTROLLERS ---
    itemInput.addEventListener('input', (e) => {
        const val = e.target.value.toLowerCase().trim();
        suggestionsContainer.innerHTML = ''; 
        if (val.length > 0) {
            const matches = itemHistory.filter(item => item.toLowerCase().includes(val) && item.toLowerCase() !== val).slice(0, 5); 
            matches.forEach(match => {
                const chip = document.createElement('div');
                chip.className = 'suggestion-chip';
                chip.textContent = match; 
                chip.addEventListener('click', () => { itemInput.value = match; suggestionsContainer.innerHTML = ''; priceInput.focus(); });
                suggestionsContainer.appendChild(chip);
            });
        }
    });

    addBtn.addEventListener('click', addItem);
    itemInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') addItem(); });
    priceInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') addItem(); });
    newListInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') createListBtn.click(); });

    // --- MIC SPEECH ENGINE ---
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition && micBtn) {
        const recognition = new SpeechRecognition();
        recognition.lang = 'id-ID'; recognition.interimResults = false; recognition.maxAlternatives = 1;
        
        recognition.onstart = () => { 
            micBtn.classList.add('recording'); 
            itemInput.placeholder = "Mendengarkan..."; 
        };
        
        recognition.onresult = (event) => {
            let rawText = event.results[0][0].transcript.replace(/\.$/, '');
            let cleanText = rawText.charAt(0).toUpperCase() + rawText.slice(1);
            
            itemInput.value = cleanText; 
            itemInput.placeholder = "Nama barang..."; 
            micBtn.classList.remove('recording'); 
            priceInput.focus();
        };
        
        recognition.onerror = () => { micBtn.classList.remove('recording'); itemInput.placeholder = "Nama barang..."; };
        recognition.onend = () => { micBtn.classList.remove('recording'); itemInput.placeholder = "Nama barang..."; };
        
        micBtn.addEventListener('click', () => recognition.start());
    } else if (micBtn) { 
        micBtn.style.display = 'none'; 
    }

    // --- ENGINES: KALKULATOR HARGA JUAL ECERAN ---
    const saveRetailSettings = () => {
        localStorage.setItem('grocify_retail_settings', JSON.stringify(retailSettings));
    };

    const syncRetailControlsUI = () => {
        const validSteps = [500, 1000, 2000];
        if (!validSteps.includes(parseInt(retailSettings.roundStep))) {
            retailSettings.roundStep = 500;
            saveRetailSettings();
        }

        retailProfitInput.value = retailSettings.profitPercent;
        roundPills.forEach(pill => {
            pill.classList.toggle('active', parseInt(pill.dataset.round) === parseInt(retailSettings.roundStep));
        });
    };

    const openRetailView = () => {
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList) return;

        retailListSubtitle.textContent = currentList.name;
        syncRetailControlsUI();
        renderRetailView();

        retailView.style.display = 'flex';
        window.history.pushState({ view: 'retail_page' }, '');
    };

    const closeRetailView = () => {
        retailView.style.display = 'none';
        renderDetailList(); // Sinkronkan jika ada harga yang baru diisi dari halaman eceran
    };

    const renderRetailView = () => {
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList) return;

        const profitPct = Math.max(0, parseFloat(retailSettings.profitPercent) || 0);
        const roundStep = parseInt(retailSettings.roundStep) || 500;

        let totalModalAll = 0;
        let totalProfitAll = 0;
        let totalUnitQty = 0;

        retailListEl.innerHTML = '';

        const activeItems = currentList.items
            .map((item, index) => ({ ...item, originalIndex: index }))
            .filter(item => getItemStatus(item) !== 'crossed');
        const crossedCount = currentList.items.length - activeItems.length;

        if (activeItems.length === 0) {
            retailTotalItemsEl.textContent = '0 Item';
            retailTotalModalEl.textContent = 'Rp 0';
            retailEstProfitEl.textContent = 'Rp 0';
            const emptyMsg = currentList.items.length === 0
                ? 'Belum ada barang di daftar ini.'
                : `Semua barang (${crossedCount}) sedang dicoret dan tidak dihitung.`;
            retailListEl.innerHTML = `<p style="text-align:center; color: var(--text-secondary); margin-top: 40px; font-size: 13.5px;">${emptyMsg}</p>`;
            return;
        }

        activeItems.forEach((item) => {
            const buyPrice = parseInt(item.price) || 0;
            const qty = parseInt(item.qty) || 1;
            const packSize = Math.max(1, parseInt(item.packSize) || 1);
            const unitLabel = item.unit || 'Pcs';

            totalUnitQty += qty;

            const li = document.createElement('li');
            li.className = 'retail-card';

            if (buyPrice <= 0) {
                li.innerHTML = `
                    <div class="retail-card-top">
                        <span class="retail-item-name">${escapeHTML(item.text)}</span>
                        <span class="retail-qty-badge">${qty} ${escapeHTML(unitLabel)}</span>
                    </div>
                    <div class="retail-card-bottom">
                        <div class="retail-no-price">
                            <span>Harga beli belum diisi</span>
                            <button class="btn-set-price" onclick="quickSetRetailPrice(${item.originalIndex})">Isi Harga</button>
                        </div>
                    </div>
                `;
            } else {
                const modalItemTotal = buyPrice * qty;
                const modalPerEcer = buyPrice / packSize;
                const rawSellPrice = Number((modalPerEcer * (1 + profitPct / 100)).toFixed(2));
                const retailPrice = Math.ceil(rawSellPrice / roundStep) * roundStep;
                const profitPerEcer = retailPrice - modalPerEcer;
                const totalItemProfit = (retailPrice * qty * packSize) - modalItemTotal;

                totalModalAll += modalItemTotal;
                totalProfitAll += totalItemProfit;

                const ecerUnitLabel = packSize > 1 ? '/ecer' : `/${escapeHTML(unitLabel)}`;

                li.innerHTML = `
                    <div class="retail-card-top">
                        <span class="retail-item-name">${escapeHTML(item.text)}</span>
                        <span class="retail-qty-badge">${qty} ${escapeHTML(unitLabel)}</span>
                    </div>
                    <div class="retail-card-bottom">
                        <div class="retail-cost-info">
                            <span class="retail-cost-line">Modal: <strong>${formatRupiah(buyPrice)}</strong>/${escapeHTML(unitLabel)}</span>
                            ${packSize > 1 ? `<span class="retail-cost-line">Modal ecer: <strong>${formatRupiah(Math.round(modalPerEcer))}</strong></span>` : ''}
                            <button type="button" class="pack-size-btn" onclick="editItemPackSize(${item.originalIndex})">
                                ${ICONS.edit} Isi: ${packSize}
                            </button>
                        </div>
                        <div class="retail-price-box">
                            <span class="retail-price-label">Harga Eceran</span>
                            <span class="retail-price-value">${formatRupiah(retailPrice)}</span>
                            <span class="retail-profit-sub">+${formatRupiah(Math.round(profitPerEcer))}${ecerUnitLabel}</span>
                        </div>
                    </div>
                `;
            }

            retailListEl.appendChild(li);
        });

        if (crossedCount > 0) {
            const infoLi = document.createElement('li');
            infoLi.style.cssText = 'list-style:none; text-align:center; color: var(--text-secondary); font-size: 12px; padding: 6px 4px 12px;';
            infoLi.textContent = `${crossedCount} barang yang dicoret tidak ikut dihitung.`;
            retailListEl.appendChild(infoLi);
        }

        retailTotalItemsEl.textContent = `${activeItems.length} Jenis (${totalUnitQty})`;
        retailTotalModalEl.textContent = formatRupiah(totalModalAll);
        retailEstProfitEl.textContent = '+' + formatRupiah(Math.round(totalProfitAll));
    };

    window.editItemPackSize = async (index) => {
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList || !currentList.items[index]) return;

        const item = currentList.items[index];
        const currentPack = parseInt(item.packSize) || 1;
        const inputVal = await showPrompt(
            'Jumlah Isi per Satuan',
            `1 ${item.unit || 'Pcs'} "${item.text}" berisi berapa eceran? (Contoh: 12 untuk Lusin, 40 untuk Dus):`,
            { inputType: 'number', defaultValue: currentPack, placeholder: 'Contoh: 12' }
        );

        if (inputVal !== null) {
            item.packSize = Math.max(1, parseInt(inputVal) || 1);
            saveAppData();
            renderRetailView();
        }
    };

    window.quickSetRetailPrice = async (index) => {
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList || !currentList.items[index]) return;

        const item = currentList.items[index];
        const inputVal = await showPrompt(
            'Isi Harga Beli',
            `Masukkan harga modal per ${item.unit || 'Pcs'} untuk "${item.text}":`,
            { inputType: 'number', placeholder: 'Contoh: 25.000' }
        );

        if (inputVal !== null) {
            item.price = Math.max(0, parseInt(inputVal) || 0);
            saveAppData();
            renderRetailView();
        }
    };

    retailTriggerBtn.addEventListener('click', openRetailView);
    optRetailCalc.addEventListener('click', () => {
        closeBottomSheet();
        openRetailView();
    });
    retailBackBtn.addEventListener('click', () => window.history.back());

    retailProfitInput.addEventListener('input', (e) => {
        retailSettings.profitPercent = e.target.value;
        saveRetailSettings();
        renderRetailView();
    });

    roundPills.forEach(pill => {
        pill.addEventListener('click', () => {
            retailSettings.roundStep = parseInt(pill.dataset.round);
            saveRetailSettings();
            syncRetailControlsUI();
            renderRetailView();
        });
    });

    // --- PINDAHKAN BARANG DICORET (✕) KE DAFTAR BARU ---
    const updateMoveCrossedBadge = () => {
        if (!moveCrossedBadge) return;
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList) {
            moveCrossedBadge.style.display = 'none';
            return;
        }

        const crossedCount = currentList.items.filter(item => getItemStatus(item) === 'crossed').length;
        if (crossedCount > 0) {
            moveCrossedBadge.textContent = crossedCount;
            moveCrossedBadge.style.display = 'inline-flex';
        } else {
            moveCrossedBadge.style.display = 'none';
        }
    };

    const moveCrossedItemsToNewList = async () => {
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList) return;

        const crossedItems = currentList.items.filter(item => getItemStatus(item) === 'crossed');

        if (crossedItems.length === 0) {
            await showAlert(
                'Tidak Ada Barang Dicoret',
                'Belum ada barang bertanda silang (✕) di daftar ini untuk dipindahkan.'
            );
            return;
        }

        const defaultNewName = `${currentList.name} (Susulan)`;
        const inputName = await showPrompt(
            'Pindahkan Barang Dicoret',
            `Ditemukan ${crossedItems.length} barang bertanda silang (✕). Masukkan nama daftar baru (barang akan dipindahkan dan statusnya direset ke belum dibeli):`,
            {
                inputType: 'text',
                defaultValue: defaultNewName,
                placeholder: 'Contoh: Toko Fatma / Belanja Susulan'
            }
        );

        if (inputName === null) return; // Pengguna menekan Batal

        const newListName = inputName.trim();
        if (!newListName) {
            await showAlert('Nama Daftar Kosong', 'Masukkan nama daftar baru terlebih dahulu.');
            return;
        }

        // Salin semua detail barang (kategori, qty, satuan, harga, isi kemasan, catatan) dengan status bersih
        const movedItems = crossedItems.map(item => ({
            text: item.text,
            completed: false,
            status: 'pending',
            category: item.category || 'Umum',
            price: parseInt(item.price) || 0,
            qty: parseInt(item.qty) || 1,
            unit: item.unit || 'Pcs',
            note: item.note || '',
            packSize: Math.max(1, parseInt(item.packSize) || 1),
            sellPrice: Math.max(0, parseInt(item.sellPrice, 10) || 0)
        }));

        const newListId = Date.now().toString();
        appData.unshift({
            id: newListId,
            name: newListName,
            items: movedItems
        });

        // Hapus barang yang sudah dipindahkan dari daftar saat ini
        currentList.items = currentList.items.filter(item => getItemStatus(item) !== 'crossed');

        saveAppData();
        renderDetailList();
        renderDashboard();
        showToast(`${movedItems.length} barang dipindahkan ke "${newListName}"!`);

        // Tawarkan untuk langsung membuka daftar baru (tanpa menumpuk riwayat tombol Back)
        const openNow = await showConfirm(
            'Berhasil Dipindahkan',
            `${movedItems.length} barang telah dipindahkan ke daftar "${newListName}". Ingin langsung membuka daftar baru tersebut?`,
            'Buka Daftar Baru',
            false
        );

        if (openNow) {
            currentListId = newListId;
            currentListTitle.textContent = newListName;
            filterQuery = '';
            if (searchItemsInput) searchItemsInput.value = '';
            if (searchBarContainer) searchBarContainer.style.display = 'none';
            renderDetailList();
        }
    };

    if (optMoveCrossed) {
        optMoveCrossed.addEventListener('click', () => {
            closeBottomSheet();
            moveCrossedItemsToNewList();
        });
    }

    // --- DUPLIKAT DAFTAR (RESTOK RUTIN) ---
    const duplicateShoppingList = async (listId, fromDetailView = false) => {
        const sourceList = appData.find(l => String(l.id) === String(listId));
        if (!sourceList) return;

        if (!sourceList.items || sourceList.items.length === 0) {
            await showAlert(
                'Daftar Masih Kosong',
                'Belum ada barang di dalam daftar ini untuk diduplikat.'
            );
            return;
        }

        // Hapus akhiran tanggal lama (DD/MM) jika ada agar nama tidak menumpuk saat restok berulang
        const baseName = sourceList.name.replace(/\s*\(\d{2}\/\d{2}\)$/, '').trim();
        const now = new Date();
        const dateShort = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}`;
        const defaultNewName = `${baseName} (${dateShort})`;

        const inputName = await showPrompt(
            'Duplikat Daftar (Restok)',
            `Salin ${sourceList.items.length} barang dari "${sourceList.name}" ke daftar baru (status centang & silang otomatis direset, harga terakhir & isi kemasan tetap tersimpan):`,
            {
                inputType: 'text',
                defaultValue: defaultNewName,
                placeholder: 'Contoh: Toko Arya (Restok)'
            }
        );

        if (inputName === null) return; // Pengguna menekan Batal

        const newListName = inputName.trim();
        if (!newListName) {
            await showAlert('Nama Daftar Kosong', 'Masukkan nama untuk daftar baru terlebih dahulu.');
            return;
        }

        const clonedItems = sourceList.items.map(item => ({
            text: item.text,
            completed: false,
            status: 'pending',
            category: item.category || 'Umum',
            price: parseInt(item.price) || 0,
            qty: parseInt(item.qty) || 1,
            unit: item.unit || 'Pcs',
            note: item.note || '',
            packSize: Math.max(1, parseInt(item.packSize) || 1),
            sellPrice: Math.max(0, parseInt(item.sellPrice, 10) || 0)
        }));

        const newListId = Date.now().toString();
        appData.unshift({
            id: newListId,
            name: newListName,
            items: clonedItems
        });

        saveAppData();
        renderDashboard();
        showToast(`Daftar "${newListName}" berhasil dibuat!`);

        if (fromDetailView) {
            const openNow = await showConfirm(
                'Daftar Berhasil Diduplikat',
                `Daftar "${newListName}" (${clonedItems.length} barang) siap digunakan. Ingin langsung membukanya sekarang?`,
                'Buka Daftar Baru',
                false
            );

            if (openNow) {
                currentListId = newListId;
                currentListTitle.textContent = newListName;
                filterQuery = '';
                if (searchItemsInput) searchItemsInput.value = '';
                if (searchBarContainer) searchBarContainer.style.display = 'none';
                renderDetailList();
            }
        }
    };

    // Disiapkan agar bisa juga dipanggil dari tombol ikon di kartu Dashboard
    window.duplicateList = (listId, event) => {
        if (event) event.stopPropagation();
        duplicateShoppingList(listId, false);
    };

    if (optDuplicateList) {
        optDuplicateList.addEventListener('click', () => {
            closeBottomSheet();
            duplicateShoppingList(currentListId, true);
        });
    }

    // --- TARGET MODAL / BATAS ANGGARAN PER DAFTAR ---
    const getBudgetState = (totalActive, limit) => {
        if (!limit || limit <= 0) return null;
        const percentRaw = (totalActive / limit) * 100;
        const percentClamped = Math.min(100, Math.max(0, percentRaw));
        const diff = limit - totalActive;

        let stateClass = '';
        let statusText = `Sisa modal ${formatRupiah(diff)}`;

        if (totalActive > limit) {
            stateClass = 'is-danger';
            statusText = `Melewati batas ${formatRupiah(Math.abs(diff))}`;
        } else if (percentRaw >= 80) {
            stateClass = 'is-warning';
            statusText = `Hampir penuh • Sisa ${formatRupiah(diff)}`;
        }

        return {
            limit,
            percentRaw,
            percentLabel: `${Math.round(percentRaw)}%`,
            percentClamped,
            stateClass,
            statusText
        };
    };

    const renderBudgetProgress = (currentList, totalAnggaran) => {
        if (!budgetProgressContainer) return;

        const limit = Math.max(0, parseInt(currentList && currentList.budgetLimit, 10) || 0);
        if (limit <= 0) {
            budgetProgressContainer.style.display = 'none';
            budgetProgressContainer.innerHTML = '';
            return;
        }

        const info = getBudgetState(totalAnggaran, limit);
        budgetProgressContainer.className = `budget-progress-container ${info.stateClass}`.trim();
        budgetProgressContainer.style.display = 'block';
        budgetProgressContainer.innerHTML = `
            <div class="budget-progress-header">
                <span class="budget-progress-title">Target Modal: ${formatRupiah(info.limit)}</span>
                <span class="budget-progress-percent">${info.percentLabel}</span>
            </div>
            <div class="budget-progress-track">
                <div class="budget-progress-fill ${info.stateClass}" style="width: ${info.percentClamped}%;"></div>
            </div>
            <div class="budget-progress-footer">
                <span class="budget-status-text ${info.stateClass}">${info.statusText}</span>
                <span class="budget-edit-hint">Ketuk untuk ubah</span>
            </div>
        `;
    };

    const syncAppViewportHeight = () => {
        const active = document.activeElement;
        const isTyping = active && (
            active.tagName === 'INPUT' ||
            active.tagName === 'TEXTAREA' ||
            active.isContentEditable
        );
        if (isTyping) return;

        const vh = window.visualViewport
            ? Math.round(window.visualViewport.height)
            : window.innerHeight;

        if (vh > 300) {
            document.documentElement.style.setProperty('--app-height', `${vh}px`);
        }

        const detailEl = document.getElementById('detail-view');
        const navEl = document.getElementById('main-navbar');
        const isDetailOpen = detailEl && window.getComputedStyle(detailEl).display !== 'none';

        if (navEl && !isDetailOpen) {
            navEl.style.display = 'flex';
        }
    };

    const resetMobileViewportScroll = () => {
        if (document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
        }
        const detailEl = document.getElementById('detail-view');
        const appContainerEl = document.querySelector('.app-container');

        const fixScroll = () => {
            window.scrollTo(0, 0);
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
            if (detailEl) detailEl.scrollTop = 0;
            if (appContainerEl) appContainerEl.scrollTop = 0;
            syncAppViewportHeight();
        };

        fixScroll();
        requestAnimationFrame(fixScroll);
        setTimeout(fixScroll, 150);
        setTimeout(fixScroll, 350);
    };

    // Sinkronkan tinggi layar saat awal dimuat & setelah kembali dari popup Google Drive
    syncAppViewportHeight();

    window.addEventListener('resize', syncAppViewportHeight);
    window.addEventListener('orientationchange', () => setTimeout(resetMobileViewportScroll, 200));
    window.addEventListener('focus', () => setTimeout(resetMobileViewportScroll, 150));
    window.addEventListener('pageshow', () => setTimeout(resetMobileViewportScroll, 150));
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
            setTimeout(resetMobileViewportScroll, 150);
        }
    });

    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', () => {
            const detailEl = document.getElementById('detail-view');
            const appContainerEl = document.querySelector('.app-container');
            const isDetailOpen = detailEl && detailEl.offsetParent !== null;

            const active = document.activeElement;
            const isTypingInBottomBar = active && active.closest && active.closest('.input-area');

            if (isDetailOpen) {
                detailEl.scrollTop = 0;
                if (!isTypingInBottomBar) {
                    window.scrollTo(0, 0);
                    document.documentElement.scrollTop = 0;
                    document.body.scrollTop = 0;
                }
            } else {
                if (appContainerEl) appContainerEl.scrollTop = 0;
                syncAppViewportHeight();
            }
        });
    }

    const editListBudgetLimit = async () => {
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList) return;

        const currentLimit = Math.max(0, parseInt(currentList.budgetLimit, 10) || 0);
        const inputVal = await showPrompt(
            'Target Modal / Anggaran',
            `Masukkan batas modal belanja untuk "${currentList.name}" (isi 0 atau kosongkan untuk menghapus batas):`,
            {
                inputType: 'number',
                formatThousands: true,
                defaultValue: currentLimit > 0 ? String(currentLimit) : '',
                placeholder: 'Contoh: 1.500.000'
            }
        );

        resetMobileViewportScroll();

        if (inputVal === null) return; // Pengguna menekan Batal

        const cleaned = String(inputVal).replace(/[^\d]/g, '');
        const newLimit = cleaned === '' ? 0 : (parseInt(cleaned, 10) || 0);

        currentList.budgetLimit = newLimit;
        saveAppData();
        renderDetailList();
        renderDashboard();
        resetMobileViewportScroll();

        showToast(
            newLimit > 0
                ? `Target modal diatur ke ${formatRupiah(newLimit)}`
                : 'Target modal dihapus.'
        );
    };

    if (optBudgetLimit) {
        optBudgetLimit.addEventListener('click', () => {
            closeBottomSheet();
            setTimeout(() => editListBudgetLimit(), 150);
        });
    }

    if (budgetProgressContainer) {
        budgetProgressContainer.addEventListener('click', editListBudgetLimit);
    }

    // --- MODE CEK HARGA JUAL (TANPA MODAL) ---
    const optSellPriceMode = document.getElementById('opt-sell-price-mode');
    const optSellPriceLabel = document.getElementById('opt-sell-price-label');
    const sellModeBanner = document.getElementById('sell-mode-banner');

    let isSellPriceMode = localStorage.getItem('smartGrocifySellMode') === 'true';
    let defaultSellMargin = Math.max(0, parseFloat(localStorage.getItem('smartGrocifySellMargin')) || 20);

    const roundSellingPrice = (amount) => {
        if (!amount || amount <= 0) return 0;
        const step = amount < 1000 ? 100 : 500;
        return Math.ceil(amount / step) * step;
    };

    const getItemSellingInfo = (item) => {
        const customSell = Math.max(0, parseInt(item.sellPrice, 10) || 0);
        const modalPrice = Math.max(0, parseInt(item.price, 10) || 0);
        const packSize = Math.max(1, parseInt(item.packSize, 10) || 1);

        let mainSellPrice = 0;
        let isCustom = false;

        if (customSell > 0) {
            mainSellPrice = customSell;
            isCustom = true;
        } else if (modalPrice > 0) {
            mainSellPrice = roundSellingPrice(modalPrice * (1 + (defaultSellMargin / 100)));
        }

        const retailSellPrice = (packSize > 1 && mainSellPrice > 0)
            ? roundSellingPrice(mainSellPrice / packSize)
            : 0;

        return { mainSellPrice, retailSellPrice, packSize, isCustom };
    };

    const syncSellPriceModeUI = () => {
        document.body.classList.toggle('sell-price-mode', isSellPriceMode);

        if (optSellPriceLabel) {
            optSellPriceLabel.textContent = isSellPriceMode
                ? 'Matikan mode cek harga jual'
                : 'Mode cek harga jual';
        }

        if (sellModeBanner) {
            if (!isSellPriceMode) {
                sellModeBanner.style.display = 'none';
                sellModeBanner.innerHTML = '';
            } else {
                sellModeBanner.style.display = 'flex';
                sellModeBanner.innerHTML = `
                    <div class="sell-mode-banner-top">
                        <span class="sell-mode-banner-title">Mode Cek Harga Jual</span>
                        <div class="sell-mode-banner-actions">
                            <button type="button" class="btn-sell-banner" id="btn-sell-margin">Margin ${defaultSellMargin}%</button>
                            <button type="button" class="btn-sell-banner is-exit" id="btn-sell-exit">Keluar</button>
                        </div>
                    </div>
                    <span class="sell-mode-banner-sub">Modal disembunyikan • Ketuk barang untuk ubah</span>
                `;

                const btnMargin = document.getElementById('btn-sell-margin');
                const btnExit = document.getElementById('btn-sell-exit');
                if (btnMargin) btnMargin.addEventListener('click', editDefaultSellMargin);
                if (btnExit) btnExit.addEventListener('click', toggleSellPriceMode);
            }
        }
    };

    const toggleSellPriceMode = () => {
        isSellPriceMode = !isSellPriceMode;
        localStorage.setItem('smartGrocifySellMode', String(isSellPriceMode));
        syncSellPriceModeUI();
        renderDetailList();
        renderDashboard();
        showToast(
            isSellPriceMode
                ? 'Mode Cek Harga Jual aktif (modal disembunyikan).'
                : 'Kembali ke mode belanja normal.'
        );
    };

    const editDefaultSellMargin = async () => {
        const inputVal = await showPrompt(
            'Persentase Margin Bawaan (%)',
            'Masukkan persentase keuntungan otomatis untuk barang yang belum diberi harga jual khusus:',
            {
                inputType: 'number',
                defaultValue: String(defaultSellMargin),
                placeholder: 'Contoh: 20'
            }
        );

        resetMobileViewportScroll();
        if (inputVal === null) return;

        const parsed = parseFloat(String(inputVal).replace(',', '.'));
        if (isNaN(parsed) || parsed < 0) {
            showToast('Masukkan angka persentase yang valid.');
            return;
        }

        defaultSellMargin = parsed;
        localStorage.setItem('smartGrocifySellMargin', String(defaultSellMargin));
        syncSellPriceModeUI();
        renderDetailList();
        showToast(`Margin bawaan diatur ke ${defaultSellMargin}%`);
    };

    window.editItemSellPrice = async (index) => {
        const currentList = appData.find(l => l.id === currentListId);
        if (!currentList || !currentList.items[index]) return;

        const item = currentList.items[index];
        const currentCustom = Math.max(0, parseInt(item.sellPrice, 10) || 0);
        const unitLabel = item.unit || 'Pcs';

        const inputVal = await showPrompt(
            `Harga Jual • ${item.text}`,
            `Masukkan harga jual tetap per ${unitLabel} (isi 0 atau kosongkan untuk ikut hitungan margin otomatis):`,
            {
                inputType: 'number',
                formatThousands: true,
                defaultValue: currentCustom > 0 ? String(currentCustom) : '',
                placeholder: 'Contoh: 15.000'
            }
        );

        resetMobileViewportScroll();
        if (inputVal === null) return;

        const cleaned = String(inputVal).replace(/[^\d]/g, '');
        item.sellPrice = cleaned === '' ? 0 : (parseInt(cleaned, 10) || 0);

        saveAppData();
        renderDetailList();
        showToast(
            item.sellPrice > 0
                ? `Harga jual ${item.text} diatur ke ${formatRupiah(item.sellPrice)}`
                : `Harga jual ${item.text} kembali ikut margin otomatis.`
        );
    };

    if (optSellPriceMode) {
        optSellPriceMode.addEventListener('click', () => {
            closeBottomSheet();
            toggleSellPriceMode();
        });
    }

    // --- PENCARIAN PRODUK GLOBAL & REKOMENDASI HARGA ECERAN TERMURAH ---
    const openGlobalSearchView = () => {
        const profitPct = Math.max(0, parseFloat(retailSettings.profitPercent) || 0);
        const roundStep = parseInt(retailSettings.roundStep) || 500;
        globalSearchMeta.textContent = `Hitungan eceran memakai pengaturan saat ini: Laba ${profitPct}% • Pembulatan ${formatRupiah(roundStep)}`;

        globalSearchView.style.display = 'flex';
        renderGlobalSearch(globalSearchInput.value);

        setTimeout(() => globalSearchInput.focus(), 60);
        window.history.pushState({ view: 'global_search_page' }, '');
    };

    const closeGlobalSearchView = (isPopStateTriggered = false) => {
        globalSearchView.style.display = 'none';
        if (!isPopStateTriggered) {
            window.history.back();
        }
    };

    const renderGlobalSearch = (rawQuery) => {
        const query = rawQuery.trim();
        globalSearchClearBtn.style.display = query ? 'block' : 'none';
        globalSearchSummary.innerHTML = '';
        globalSearchResults.innerHTML = '';

        if (!query) {
            globalSearchResults.innerHTML = `<li style="text-align:center; color: var(--text-secondary); margin-top: 36px; font-size: 13.5px; line-height: 1.5;">Ketik nama produk (misal: <strong>Susu Beruang</strong>) untuk melihat perbandingan harga eceran dari semua daftar belanja Anda.</li>`;
            return;
        }

        const keywords = query.toLowerCase().split(/\s+/).filter(Boolean);
        const profitPct = Math.max(0, parseFloat(retailSettings.profitPercent) || 0);
        const roundStep = parseInt(retailSettings.roundStep) || 500;

        const matches = [];

        appData.forEach(list => {
            list.items.forEach((item, index) => {
                // Abaikan barang yang sedang dicoret (status X)
                if (getItemStatus(item) === 'crossed') return;

                const lowerName = item.text.toLowerCase();
                const isMatch = keywords.every(kw => lowerName.includes(kw));
                if (!isMatch) return;

                const buyPrice = parseInt(item.price) || 0;
                const qty = parseInt(item.qty) || 1;
                const packSize = Math.max(1, parseInt(item.packSize) || 1);
                const unitLabel = item.unit || 'Pcs';

                let modalPerEcer = Infinity;
                let retailPrice = Infinity;

                if (buyPrice > 0) {
                    modalPerEcer = buyPrice / packSize;
                    const rawSellPrice = Number((modalPerEcer * (1 + profitPct / 100)).toFixed(2));
                    retailPrice = Math.ceil(rawSellPrice / roundStep) * roundStep;
                }

                matches.push({
                    listId: list.id,
                    listName: list.name,
                    listDate: formatDate(list.id),
                    originalIndex: index,
                    text: item.text,
                    buyPrice,
                    qty,
                    packSize,
                    unitLabel,
                    modalPerEcer,
                    retailPrice
                });
            });
        });

        if (matches.length === 0) {
            globalSearchResults.innerHTML = `<li style="text-align:center; color: var(--text-secondary); margin-top: 36px; font-size: 13.5px;">Produk "<strong>${escapeHTML(query)}</strong>" tidak ditemukan di daftar mana pun.</li>`;
            return;
        }

        // Urutkan dari Harga Eceran termurah, lalu Modal Ecer termurah; harga kosong di bawah
        matches.sort((a, b) => {
            if (a.retailPrice !== b.retailPrice) return a.retailPrice - b.retailPrice;
            if (a.modalPerEcer !== b.modalPerEcer) return a.modalPerEcer - b.modalPerEcer;
            return a.listName.localeCompare(b.listName);
        });

        const pricedMatches = matches.filter(m => m.buyPrice > 0);
        const bestMatch = pricedMatches.length > 0 ? pricedMatches[0] : null;
        const highestMatch = pricedMatches.length > 1 ? pricedMatches[pricedMatches.length - 1] : null;

        // Tampilkan kotak rekomendasi termurah
        if (bestMatch) {
            const bestEcerUnit = bestMatch.packSize > 1 ? '/ecer' : `/${escapeHTML(bestMatch.unitLabel)}`;
            const diffRetail = highestMatch ? (highestMatch.retailPrice - bestMatch.retailPrice) : 0;
            const diffModal = highestMatch ? Math.round(highestMatch.modalPerEcer - bestMatch.modalPerEcer) : 0;

            let savingsText = `Ditemukan di ${matches.length} daftar • Modal ecer ${formatRupiah(Math.round(bestMatch.modalPerEcer))}${bestEcerUnit}`;
            if (highestMatch && diffRetail > 0) {
                savingsText += ` • Hemat ${formatRupiah(diffRetail)}${bestEcerUnit} dibanding ${escapeHTML(highestMatch.listName)}`;
            } else if (highestMatch && diffModal > 0) {
                savingsText += ` • Modal lebih hemat ${formatRupiah(diffModal)}${bestEcerUnit} dibanding ${escapeHTML(highestMatch.listName)}`;
            }

            globalSearchSummary.innerHTML = `
                <div class="best-deal-banner">
                    <span class="best-deal-label">Rekomendasi Termurah</span>
                    <div class="best-deal-title">${escapeHTML(bestMatch.listName)} — ${formatRupiah(bestMatch.retailPrice)}${bestEcerUnit}</div>
                    <div class="best-deal-sub">${savingsText}</div>
                </div>
            `;
        }

        matches.forEach(item => {
            const isCheapest = bestMatch &&
                item.buyPrice > 0 &&
                item.retailPrice === bestMatch.retailPrice &&
                Math.round(item.modalPerEcer) === Math.round(bestMatch.modalPerEcer);

            const ecerUnit = item.packSize > 1 ? '/ecer' : `/${escapeHTML(item.unitLabel)}`;
            const packInfo = item.packSize > 1 ? ` • Isi ${item.packSize}` : '';
            const modalLine = item.buyPrice > 0
                ? `Modal: ${formatRupiah(item.buyPrice)}/${escapeHTML(item.unitLabel)}${item.packSize > 1 ? ` (${formatRupiah(Math.round(item.modalPerEcer))}/ecer)` : ''}`
                : 'Harga beli belum diisi';

            const li = document.createElement('li');
            li.className = `global-result-card ${isCheapest ? 'is-cheapest' : ''}`.trim();
            li.onclick = () => openFromGlobalSearch(item.listId, item.originalIndex);

            li.innerHTML = `
                <div class="global-result-top">
                    <span class="global-store-badge">${escapeHTML(item.listName)} • ${item.listDate}</span>
                    ${isCheapest ? `<span class="cheapest-pill">Termurah</span>` : ''}
                </div>
                <div class="global-result-body">
                    <div class="global-result-info">
                        <span class="global-item-name">${escapeHTML(item.text)}</span>
                        <span class="global-item-sub">${item.qty} ${escapeHTML(item.unitLabel)}${packInfo}</span>
                        <span class="global-item-sub">${modalLine}</span>
                    </div>
                    <div class="global-result-price">
                        ${item.buyPrice > 0
                            ? `<span class="global-ecer-label">Harga Eceran</span><span class="global-ecer-val">${formatRupiah(item.retailPrice)}<small style="font-size:11px;font-weight:500;">${ecerUnit}</small></span>`
                            : `<span class="global-no-price">Belum ada harga</span>`
                        }
                    </div>
                </div>
            `;
            globalSearchResults.appendChild(li);
        });
    };

    window.openFromGlobalSearch = (listId, itemIndex) => {
        const targetList = appData.find(l => l.id === listId);
        const targetItem = targetList && targetList.items[itemIndex] ? targetList.items[itemIndex] : null;

        globalSearchView.style.display = 'none';
        openList(listId);

        // Langsung saring produk tersebut di halaman daftar agar tidak perlu scroll mencari lagi
        if (targetItem) {
            filterQuery = targetItem.text;
            searchItemsInput.value = targetItem.text;
            searchBarContainer.style.display = 'flex';
            renderDetailList();
        }
    };

    openGlobalSearchBtn.addEventListener('click', openGlobalSearchView);
    globalSearchBackBtn.addEventListener('click', () => closeGlobalSearchView(false));
    globalSearchInput.addEventListener('input', (e) => renderGlobalSearch(e.target.value));
    globalSearchClearBtn.addEventListener('click', () => {
        globalSearchInput.value = '';
        renderGlobalSearch('');
        globalSearchInput.focus();
    });

    // --- ENGINES: BOTTOM TOAST NOTIFICATION ---
    const appToast = document.getElementById('app-toast');
    const appToastText = document.getElementById('app-toast-text');
    let toastTimer = null;

    const showToast = (message, duration = 3800) => {
        if (!appToast || !appToastText) return;
        appToastText.textContent = message;
        appToast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            appToast.classList.remove('show');
        }, duration);
    };

    // Tampilkan notifikasi dari bawah jika aplikasi baru saja selesai auto-update
    if (sessionStorage.getItem('grocify_just_updated') === '1') {
        sessionStorage.removeItem('grocify_just_updated');
        setTimeout(() => {
            showToast('Aplikasi telah diperbarui ke versi terbaru!');
        }, 350);
    }

    // --- ENGINES: PWA INSTALL BUTTON ---
    const installAppBtn = document.getElementById('install-app-btn');
    let deferredInstallPrompt = null;

    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent);

    if (installAppBtn && !isStandalone) {
        // Android / Chrome / Edge: munculkan tombol saat browser siap memasang PWA
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredInstallPrompt = e;
            installAppBtn.style.display = 'inline-flex';
        });

        // iOS Safari: tampilkan tombol untuk memberi panduan singkat pasang ke Home Screen
        if (isIOS) {
            installAppBtn.style.display = 'inline-flex';
        }

        installAppBtn.addEventListener('click', async () => {
            if (deferredInstallPrompt) {
                deferredInstallPrompt.prompt();
                const { outcome } = await deferredInstallPrompt.userChoice;
                deferredInstallPrompt = null;
                if (outcome === 'accepted') {
                    installAppBtn.style.display = 'none';
                }
            } else if (isIOS) {
                await showAlert(
                    'Install di iPhone / iPad',
                    'Ketuk ikon Bagikan (Share) di bilah bawah Safari, lalu pilih "Tambah ke Layar Utama" (Add to Home Screen).'
                );
            }
        });

        window.addEventListener('appinstalled', () => {
            deferredInstallPrompt = null;
            installAppBtn.style.display = 'none';
            showToast('Smart Grocify berhasil dipasang di perangkat Anda!');
        });
    }

    // --- ENGINES: PWA SERVICE WORKER & AUTO-UPDATE ---
    if ('serviceWorker' in navigator) {
        let hadController = Boolean(navigator.serviceWorker.controller);
        let isRefreshing = false;

        // Saat versi baru aktif, terapkan otomatis tanpa perlu refresh manual
        navigator.serviceWorker.addEventListener('controllerchange', () => {
            if (!hadController || isRefreshing) return;
            isRefreshing = true;
            sessionStorage.setItem('grocify_just_updated', '1');
            window.location.reload();
        });

        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
                .then((registration) => {
                    // Cek pembaruan otomatis saat pengguna kembali membuka aplikasi
                    document.addEventListener('visibilitychange', () => {
                        if (document.visibilityState === 'visible') {
                            registration.update().catch(() => {});
                        }
                    });

                    // Cek pembaruan berkala di latar belakang setiap 15 menit jika aplikasi terus terbuka
                    setInterval(() => {
                        registration.update().catch(() => {});
                    }, 15 * 60 * 1000);
                })
                .catch((err) => console.log('ServiceWorker gagal terdaftar:', err));
        });
    }

    // --- ENGINES: NORMALISASI DATA, PENCADANGAN LOKAL & GOOGLE DRIVE ---
    const normalizeAppData = (lists) => {
        if (!Array.isArray(lists)) return [];
        return lists
            .filter(list => list && typeof list === 'object')
            .map((list, idx) => ({
                id: String(list.id || (Date.now() + idx)),
                name: String(list.name || 'Daftar Tanpa Nama').trim() || 'Daftar Tanpa Nama',
                budgetLimit: Math.max(0, parseInt(list.budgetLimit, 10) || 0),
                items: Array.isArray(list.items)
                    ? list.items
                        .filter(item => item && typeof item === 'object' && String(item.text || '').trim() !== '')
                        .map(item => {
                            const status = getItemStatus(item);
                            return {
                                text: String(item.text).trim(),
                                completed: status === 'checked',
                                status: status,
                                category: categories.includes(item.category) ? item.category : 'Umum',
                                price: Math.max(0, parseInt(item.price) || 0),
                                qty: Math.max(1, parseInt(item.qty) || 1),
                                unit: String(item.unit || 'Pcs'),
                                note: String(item.note || '').trim(),
                                packSize: Math.max(1, parseInt(item.packSize) || 1),
                                sellPrice: Math.max(0, parseInt(item.sellPrice, 10) || 0)
                            };
                        })
                    : []
            }));
    };

    // Pastikan data lama otomatis menyesuaikan struktur versi terbaru tanpa hilang
    appData = normalizeAppData(appData);
    saveAppData();

    const backupTriggerBtn = document.getElementById('backup-trigger-btn');
    const backupSheetOverlay = document.getElementById('backup-sheet-overlay');
    const backupSheet = document.getElementById('backup-sheet');
    const closeBackupSheetBtn = document.getElementById('close-backup-sheet');
    const backupDataSummaryEl = document.getElementById('backup-data-summary');
    const backupLastDateEl = document.getElementById('backup-last-date');
    const btnExportBackup = document.getElementById('btn-export-backup');
    const btnImportMerge = document.getElementById('btn-import-merge');
    const btnImportReplace = document.getElementById('btn-import-replace');
    const backupFileInput = document.getElementById('backup-file-input');

    const gdriveBackupBtn = document.getElementById('gdrive-backup-btn');
    const gdriveRestoreBtn = document.getElementById('gdrive-restore-btn');
    const gdriveRestoreOverlay = document.getElementById('gdrive-restore-overlay');
    const gdriveRestoreSheet = document.getElementById('gdrive-restore-sheet');
    const closeGDriveRestoreBtn = document.getElementById('close-gdrive-restore-sheet');
    const refreshGDriveListBtn = document.getElementById('refresh-gdrive-list');
    const gdriveFilesContainer = document.getElementById('gdrive-files-container');

    let pendingRestoreMode = 'merge'; // 'merge' | 'replace'
    let isGDriveRestoring = false;

    // Helper struktur cadangan bersama (dipakai oleh Backup Lokal & Google Drive)
    const buildBackupPayload = (timestamp = Date.now()) => {
        const storedMarginRaw = localStorage.getItem('smartGrocifySellMargin');
        const storedMarginNum = storedMarginRaw !== null ? parseFloat(storedMarginRaw) : NaN;
        const resolvedSellMargin = (Number.isFinite(storedMarginNum) && storedMarginNum >= 0)
            ? storedMarginNum
            : (Number.isFinite(defaultSellMargin) ? Math.max(0, defaultSellMargin) : 20);

        return {
            app: 'Smart Grocify',
            schemaVersion: 2,
            exportedAt: timestamp,
            data: {
                appData: normalizeAppData(appData),
                itemHistory: itemHistory,
                memo: localStorage.getItem('grocify_memo') || '',
                theme: localStorage.getItem('grocify_theme') || 'default',
                retailSettings: retailSettings,
                sellPriceSettings: {
                    defaultMargin: resolvedSellMargin
                }
            }
        };
    };

    // Helper pemulihan bersama (dipakai oleh Pemulihan Lokal & Google Drive)
    const applyBackupData = async (parsed, mode) => {
        const payload = parsed && parsed.data ? parsed.data : parsed;

        if (!payload || !Array.isArray(payload.appData)) {
            await showAlert('File Tidak Valid', 'File yang dipilih bukan cadangan Smart Grocify yang sah.');
            return false;
        }

        const incomingLists = normalizeAppData(payload.appData);
        const incomingItemsCount = incomingLists.reduce((acc, l) => acc + l.items.length, 0);
        const backupDateLabel = parsed.exportedAt ? formatDate(parsed.exportedAt) : '-';

        if (mode === 'replace') {
            const confirmed = await showConfirm(
                'Timpa Semua Data?',
                `File cadangan (${backupDateLabel}) berisi ${incomingLists.length} daftar dan ${incomingItemsCount} barang. Seluruh data saat ini akan diganti.`,
                'Ya, Pulihkan',
                true
            );
            if (!confirmed) return false;

            appData = incomingLists;
            saveAppData();

            if (Array.isArray(payload.itemHistory)) {
                itemHistory = payload.itemHistory.filter(h => typeof h === 'string' && h.trim() !== '');
                localStorage.setItem('grocify_history', JSON.stringify(itemHistory));
            }
            if (typeof payload.memo === 'string') {
                localStorage.setItem('grocify_memo', payload.memo);
                if (memoTextarea) memoTextarea.value = payload.memo;
            }
            if (typeof payload.theme === 'string' && themeColors[payload.theme]) {
                applyTheme(payload.theme);
            }
            if (payload.retailSettings && typeof payload.retailSettings === 'object') {
                const validSteps = [500, 1000, 2000];
                const parsedStep = parseInt(payload.retailSettings.roundStep);
                retailSettings = {
                    profitPercent: payload.retailSettings.profitPercent ?? 20,
                    roundStep: validSteps.includes(parsedStep) ? parsedStep : 500
                };
                saveRetailSettings();
            }
            if (payload.sellPriceSettings && typeof payload.sellPriceSettings === 'object') {
                const parsedMargin = parseFloat(payload.sellPriceSettings.defaultMargin);
                if (Number.isFinite(parsedMargin) && parsedMargin >= 0) {
                    defaultSellMargin = parsedMargin;
                    localStorage.setItem('smartGrocifySellMargin', String(defaultSellMargin));
                }
            }

            renderDashboard();
            if (currentListId) renderDetailList();
            if (typeof renderMonthlySummary === 'function') renderMonthlySummary();
            if (typeof syncSellPriceModeUI === 'function') syncSellPriceModeUI();
            updateBackupSummaryUI();
            showToast('Seluruh data berhasil dipulihkan!');
            return true;
        } else {
            const confirmed = await showConfirm(
                'Gabungkan Data Cadangan?',
                `File cadangan (${backupDateLabel}) berisi ${incomingLists.length} daftar (${incomingItemsCount} barang). Daftar baru akan ditambahkan tanpa menghapus data saat ini.`,
                'Gabungkan',
                false
            );
            if (!confirmed) return false;

            const existingIds = new Set(appData.map(l => l.id));
            let addedCount = 0;

            incomingLists.forEach(list => {
                if (!existingIds.has(list.id)) {
                    appData.push(list);
                    existingIds.add(list.id);
                    addedCount++;
                }
            });

            // Urutkan daftar terbaru di atas berdasarkan timestamp id
            appData.sort((a, b) => (parseInt(b.id) || 0) - (parseInt(a.id) || 0));
            saveAppData();

            if (Array.isArray(payload.itemHistory)) {
                payload.itemHistory.forEach(h => {
                    if (typeof h === 'string') saveToHistory(h);
                });
            }

            if (typeof payload.memo === 'string' && payload.memo.trim() !== '') {
                const currentMemo = (localStorage.getItem('grocify_memo') || '').trim();
                if (currentMemo === '') {
                    localStorage.setItem('grocify_memo', payload.memo);
                    if (memoTextarea) memoTextarea.value = payload.memo;
                }
            }

            if (payload.sellPriceSettings && typeof payload.sellPriceSettings === 'object') {
                const hasLocalMargin = localStorage.getItem('smartGrocifySellMargin') !== null;
                const parsedMargin = parseFloat(payload.sellPriceSettings.defaultMargin);
                if (!hasLocalMargin && Number.isFinite(parsedMargin) && parsedMargin >= 0) {
                    defaultSellMargin = parsedMargin;
                    localStorage.setItem('smartGrocifySellMargin', String(defaultSellMargin));
                }
            }

            renderDashboard();
            if (currentListId) renderDetailList();
            if (typeof renderMonthlySummary === 'function') renderMonthlySummary();
            if (typeof syncSellPriceModeUI === 'function') syncSellPriceModeUI();
            updateBackupSummaryUI();
            showToast(
                addedCount > 0
                    ? `${addedCount} daftar baru berhasil digabungkan!`
                    : 'Semua daftar dari cadangan sudah ada di perangkat ini.'
            );
            return true;
        }
    };

    const updateBackupSummaryUI = () => {
        const totalLists = appData.length;
        const totalItems = appData.reduce((acc, l) => acc + l.items.length, 0);
        if (backupDataSummaryEl) {
            backupDataSummaryEl.textContent = `${totalLists} Daftar • ${totalItems} Barang`;
        }
        const lastBackupTs = localStorage.getItem('grocify_last_backup');
        if (backupLastDateEl) {
            backupLastDateEl.textContent = lastBackupTs ? formatDate(lastBackupTs) : 'Belum pernah';
        }
    };

    const openBackupSheet = () => {
        updateBackupSummaryUI();
        if (backupSheetOverlay) backupSheetOverlay.classList.add('show');
        if (backupSheet) backupSheet.classList.add('show');
    };

    const closeBackupSheet = () => {
        if (backupSheetOverlay) backupSheetOverlay.classList.remove('show');
        if (backupSheet) backupSheet.classList.remove('show');
    };

    const openGDriveRestoreSheet = () => {
        if (gdriveRestoreOverlay) gdriveRestoreOverlay.classList.add('show');
        if (gdriveRestoreSheet) gdriveRestoreSheet.classList.add('show');
    };

    const closeGDriveRestoreSheet = () => {
        if (gdriveRestoreOverlay) gdriveRestoreOverlay.classList.remove('show');
        if (gdriveRestoreSheet) gdriveRestoreSheet.classList.remove('show');
    };

    if (backupTriggerBtn) backupTriggerBtn.addEventListener('click', openBackupSheet);
    if (backupSheetOverlay) backupSheetOverlay.addEventListener('click', closeBackupSheet);
    if (closeBackupSheetBtn) closeBackupSheetBtn.addEventListener('click', closeBackupSheet);

    if (gdriveRestoreOverlay) gdriveRestoreOverlay.addEventListener('click', closeGDriveRestoreSheet);
    if (closeGDriveRestoreBtn) closeGDriveRestoreBtn.addEventListener('click', closeGDriveRestoreSheet);

    // 1. EKSPOR / CADANGKAN DATA KE FILE .JSON LOKAL
    if (btnExportBackup) {
        btnExportBackup.addEventListener('click', () => {
            const now = Date.now();
            const d = new Date(now);
            const dateTag = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
            const backupPayload = buildBackupPayload(now);

            const jsonStr = JSON.stringify(backupPayload, null, 2);
            const blob = new Blob([jsonStr], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `Smart-Grocify-Backup-${dateTag}.json`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setTimeout(() => URL.revokeObjectURL(url), 1000);

            localStorage.setItem('grocify_last_backup', String(now));
            updateBackupSummaryUI();
            closeBackupSheet();
            showToast('Cadangan data berhasil diunduh!');
        });
    }

    // 1B. INTEGRASI GOOGLE DRIVE (CADANGKAN & PULIHKAN)
    const GDRIVE_CLIENT_ID = '92734378879-82qg726lp53bt84qg54l433m2ht46a77.apps.googleusercontent.com';
    const GDRIVE_FOLDER_NAME = 'Grocify Backup';
    const GDRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';

    let gdriveTokenClient = null;
    let gdriveAccessToken = null;
    let gdriveTokenExpiry = 0;

    const resetGDriveToken = () => {
        gdriveAccessToken = null;
        gdriveTokenExpiry = 0;
    };

    const requestGDriveToken = () => {
        return new Promise((resolve, reject) => {
            if (!window.google || !google.accounts || !google.accounts.oauth2) {
                reject(new Error('Layanan Google belum siap. Pastikan koneksi internet aktif lalu coba lagi.'));
                return;
            }

            if (gdriveAccessToken && Date.now() < gdriveTokenExpiry) {
                resolve(gdriveAccessToken);
                return;
            }

            gdriveTokenClient = google.accounts.oauth2.initTokenClient({
                client_id: GDRIVE_CLIENT_ID,
                scope: GDRIVE_SCOPE,
                callback: (response) => {
                    if (response.error) {
                        reject(new Error(response.error_description || 'Izin Google Drive ditolak.'));
                        return;
                    }
                    gdriveAccessToken = response.access_token;
                    gdriveTokenExpiry = Date.now() + ((response.expires_in || 3600) - 60) * 1000;
                    resolve(gdriveAccessToken);
                },
                error_callback: (err) => {
                    reject(new Error(err.type === 'popup_closed' ? 'Login Google dibatalkan.' : 'Gagal membuka jendela login Google.'));
                }
            });

            gdriveTokenClient.requestAccessToken({ prompt: '' });
        });
    };

    let isGDriveLoading = false;

    const findDriveFolderIds = async (token, folderName) => {
        const safeName = folderName.replace(/'/g, "\\'");
        const query = encodeURIComponent(`name='${safeName}' and mimeType='application/vnd.google-apps.folder' and trashed=false`);

        const searchRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=${query}&orderBy=createdTime asc&fields=files(id,name)&spaces=drive`, {
            cache: 'no-store',
            headers: { Authorization: `Bearer ${token}` }
        });
        if (searchRes.status === 401) {
            resetGDriveToken();
            throw new Error('Sesi Google kedaluwarsa. Silakan tekan tombol lagi untuk masuk ulang.');
        }
        if (!searchRes.ok) throw new Error('Gagal memeriksa folder di Google Drive.');

        const searchData = await searchRes.json();
        return Array.isArray(searchData.files) ? searchData.files.map(f => f.id) : [];
    };

    const findDriveFolderId = async (token, folderName) => {
        const ids = await findDriveFolderIds(token, folderName);
        return ids.length > 0 ? ids[0] : null;
    };

    const getOrCreateDriveFolder = async (token, folderName) => {
        const existingId = await findDriveFolderId(token, folderName);
        if (existingId) return existingId;

        const createRes = await fetch('https://www.googleapis.com/drive/v3/files', {
            method: 'POST',
            cache: 'no-store',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: folderName,
                mimeType: 'application/vnd.google-apps.folder'
            })
        });
        if (!createRes.ok) throw new Error('Gagal membuat folder pencadangan di Google Drive.');

        const createdFolder = await createRes.json();
        return createdFolder.id;
    };

    const uploadJsonToDriveFolder = async (token, folderId, fileName, payloadObj) => {
        const metadata = {
            name: fileName,
            mimeType: 'application/json',
            parents: [folderId]
        };

        const form = new FormData();
        form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
        form.append('file', new Blob([JSON.stringify(payloadObj, null, 2)], { type: 'application/json' }));

        const uploadRes = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name', {
            method: 'POST',
            cache: 'no-store',
            headers: { Authorization: `Bearer ${token}` },
            body: form
        });

        if (uploadRes.status === 401) {
            resetGDriveToken();
            throw new Error('Sesi Google kedaluwarsa. Silakan coba lagi.');
        }
        if (!uploadRes.ok) throw new Error('Gagal mengunggah file cadangan ke Google Drive.');
        return await uploadRes.json();
    };

    const listDriveBackupFiles = async (token, folderIds) => {
        const idList = Array.isArray(folderIds) ? folderIds : [folderIds];
        const parentClause = idList.map(id => `'${id}' in parents`).join(' or ');
        const query = encodeURIComponent(`(${parentClause}) and trashed=false and (mimeType='application/json' or name contains '.json')`);
        const url = `https://www.googleapis.com/drive/v3/files?q=${query}&orderBy=modifiedTime desc&pageSize=25&fields=files(id,name,modifiedTime,size)&spaces=drive`;

        const res = await fetch(url, {
            cache: 'no-store',
            headers: { Authorization: `Bearer ${token}` }
        });
        if (res.status === 401) {
            resetGDriveToken();
            throw new Error('Sesi Google kedaluwarsa. Silakan coba lagi.');
        }
        if (!res.ok) throw new Error('Gagal memuat daftar cadangan dari Google Drive.');

        const data = await res.json();
        return Array.isArray(data.files) ? data.files : [];
    };

    const downloadDriveBackupFile = async (token, fileId) => {
        const res = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media`, {
            cache: 'no-store',
            headers: { Authorization: `Bearer ${token}` }
        });
        if (res.status === 401) {
            resetGDriveToken();
            throw new Error('Sesi Google kedaluwarsa. Silakan coba lagi.');
        }
        if (!res.ok) throw new Error('Gagal mengunduh file cadangan dari Google Drive.');

        return await res.json();
    };

    const deleteDriveBackupFile = async (token, fileId) => {
        const res = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`, {
            method: 'PATCH',
            cache: 'no-store',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ trashed: true })
        });
        if (res.status === 401) {
            resetGDriveToken();
            throw new Error('Sesi Google kedaluwarsa. Silakan coba lagi.');
        }
        if (!res.ok) throw new Error('Gagal menghapus file cadangan dari Google Drive.');
        return true;
    };

    const formatDriveDateTime = (isoString) => {
        if (!isoString) return '-';
        const d = new Date(isoString);
        if (Number.isNaN(d.getTime())) return '-';
        return d.toLocaleString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatFileSize = (bytes) => {
        const num = parseInt(bytes, 10);
        if (!num || num <= 0) return '';
        if (num < 1024) return `${num} B`;
        return `${(num / 1024).toFixed(1)} KB`;
    };

    const restoreMobileLayoutAfterPopup = () => {
        if (typeof resetMobileViewportScroll === 'function') {
            resetMobileViewportScroll();
        }
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;

        if (mainNavbar && !currentListId) {
            mainNavbar.style.display = 'flex';
        }
    };

    window.addEventListener('focus', () => {
        setTimeout(restoreMobileLayoutAfterPopup, 150);
    });

    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
            setTimeout(restoreMobileLayoutAfterPopup, 150);
        }
    });

    const backupToGoogleDrive = async () => {
        if (!navigator.onLine) {
            await showAlert('Tidak Ada Koneksi', 'Hubungkan perangkat ke internet terlebih dahulu untuk mencadangkan ke Google Drive.');
            return;
        }

        const originalHTML = gdriveBackupBtn.innerHTML;
        gdriveBackupBtn.disabled = true;
        gdriveBackupBtn.innerHTML = `
            <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 13v8"/><path d="m8 17 4-4 4 4"/><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/></svg>
            <div class="backup-btn-text">
                <span>Mengunggah ke Google Drive...</span>
                <small>Mohon tunggu hingga proses selesai</small>
            </div>
        `;

        try {
            const token = await requestGDriveToken();
            const folderId = await getOrCreateDriveFolder(token, GDRIVE_FOLDER_NAME);

            const now = Date.now();
            const d = new Date(now);
            const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}_${String(d.getHours()).padStart(2, '0')}-${String(d.getMinutes()).padStart(2, '0')}`;
            const fileName = `Smart-Grocify-Backup-${stamp}.json`;
            const backupPayload = buildBackupPayload(now);

            await uploadJsonToDriveFolder(token, folderId, fileName, backupPayload);

            localStorage.setItem('grocify_last_backup', String(now));
            updateBackupSummaryUI();
            closeBackupSheet();
            showToast('Cadangan berhasil diunggah ke Google Drive!');
            await showAlert(
                'Cadangan Google Drive Berhasil',
                `File "${fileName}" berhasil disimpan ke folder "${GDRIVE_FOLDER_NAME}" di Google Drive Anda.`
            );
        } catch (err) {
            await showAlert('Gagal Mencadangkan', err.message || 'Terjadi kendala saat menghubungkan ke Google Drive.');
        } finally {
            gdriveBackupBtn.disabled = false;
            gdriveBackupBtn.innerHTML = originalHTML;
            resetMobileViewportScroll();
        }
    };

    const handleRestoreDriveFile = async (file, mode, triggerBtn) => {
        if (isGDriveRestoring || isGDriveLoading) return;
        if (!navigator.onLine) {
            await showAlert('Tidak Ada Koneksi', 'Hubungkan perangkat ke internet untuk mengunduh file cadangan.');
            return;
        }

        isGDriveRestoring = true;
        const originalText = triggerBtn.textContent;
        triggerBtn.disabled = true;
        triggerBtn.textContent = 'Memuat...';

        try {
            const token = await requestGDriveToken();
            const parsed = await downloadDriveBackupFile(token, file.id);

            closeGDriveRestoreSheet();
            await applyBackupData(parsed, mode);
        } catch (err) {
            await showAlert('Gagal Memulihkan', err.message || 'File cadangan tidak dapat diunduh atau format JSON rusak.');
        } finally {
            isGDriveRestoring = false;
            triggerBtn.disabled = false;
            triggerBtn.textContent = originalText;
            resetMobileViewportScroll();
        }
    };

    const handleDeleteDriveFile = async (file, triggerBtn) => {
        if (isGDriveRestoring || isGDriveLoading) return;
        if (!navigator.onLine) {
            await showAlert('Tidak Ada Koneksi', 'Hubungkan perangkat ke internet untuk menghapus file cadangan.');
            return;
        }

        const confirmed = await showConfirm(
            'Hapus Cadangan Google Drive?',
            `File "${file.name}" akan dipindahkan ke Sampah Google Drive dan dihapus dari daftar ini.`,
            'Hapus',
            true
        );
        if (!confirmed) {
            resetMobileViewportScroll();
            return;
        }

        isGDriveRestoring = true;
        triggerBtn.disabled = true;
        let deleted = false;

        try {
            const token = await requestGDriveToken();
            await deleteDriveBackupFile(token, file.id);
            deleted = true;
            showToast('File cadangan berhasil dihapus.');
        } catch (err) {
            triggerBtn.disabled = false;
            await showAlert('Gagal Menghapus', err.message || 'File cadangan gagal dihapus dari Google Drive.');
        } finally {
            isGDriveRestoring = false;
            resetMobileViewportScroll();
        }

        if (deleted) {
            await loadGDriveBackupList(false);
        }
    };

    const loadGDriveBackupList = async (isManualRefresh = false) => {
        if (isGDriveLoading) return;
        if (!navigator.onLine) {
            await showAlert('Tidak Ada Koneksi', 'Hubungkan perangkat ke internet terlebih dahulu untuk mengakses Google Drive.');
            return;
        }

        isGDriveLoading = true;
        if (refreshGDriveListBtn) {
            refreshGDriveListBtn.disabled = true;
            refreshGDriveListBtn.classList.add('is-spinning');
        }

        closeBackupSheet();
        openGDriveRestoreSheet();
        gdriveFilesContainer.innerHTML = `<div class="gdrive-state-msg">Memuat daftar cadangan dari Google Drive...</div>`;

        try {
            const token = await requestGDriveToken();
            const folderIds = await findDriveFolderIds(token, GDRIVE_FOLDER_NAME);

            if (folderIds.length === 0) {
                gdriveFilesContainer.innerHTML = `<div class="gdrive-state-msg">Folder <strong>${escapeHTML(GDRIVE_FOLDER_NAME)}</strong> belum ditemukan.<br>Lakukan pencadangan ke Google Drive terlebih dahulu.</div>`;
                return;
            }

            const files = await listDriveBackupFiles(token, folderIds);

            if (files.length === 0) {
                gdriveFilesContainer.innerHTML = `<div class="gdrive-state-msg">Belum ada file cadangan (.json) di folder <strong>${escapeHTML(GDRIVE_FOLDER_NAME)}</strong>.</div>`;
                return;
            }

            gdriveFilesContainer.innerHTML = '';

            files.forEach(file => {
                const sizeText = formatFileSize(file.size);
                const metaText = `${formatDriveDateTime(file.modifiedTime)}${sizeText ? ` • ${sizeText}` : ''}`;

                const card = document.createElement('div');
                card.className = 'gdrive-file-card';

                const headerEl = document.createElement('div');
                headerEl.className = 'gdrive-file-header';

                const infoEl = document.createElement('div');
                infoEl.className = 'gdrive-file-info';
                infoEl.innerHTML = `
                    <span class="gdrive-file-name">${escapeHTML(file.name)}</span>
                    <span class="gdrive-file-meta">${metaText}</span>
                `;

                const btnDelete = document.createElement('button');
                btnDelete.type = 'button';
                btnDelete.className = 'btn-gdrive-delete';
                btnDelete.setAttribute('aria-label', 'Hapus file cadangan');
                btnDelete.setAttribute('title', 'Hapus dari Google Drive');
                btnDelete.innerHTML = `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>`;
                btnDelete.addEventListener('click', () => handleDeleteDriveFile(file, btnDelete));

                headerEl.appendChild(infoEl);
                headerEl.appendChild(btnDelete);

                const actionsEl = document.createElement('div');
                actionsEl.className = 'gdrive-file-actions';

                const btnMerge = document.createElement('button');
                btnMerge.type = 'button';
                btnMerge.className = 'btn-gdrive-restore-mode merge';
                btnMerge.textContent = 'Gabungkan';
                btnMerge.addEventListener('click', () => handleRestoreDriveFile(file, 'merge', btnMerge));

                const btnReplace = document.createElement('button');
                btnReplace.type = 'button';
                btnReplace.className = 'btn-gdrive-restore-mode replace';
                btnReplace.textContent = 'Timpa Semua';
                btnReplace.addEventListener('click', () => handleRestoreDriveFile(file, 'replace', btnReplace));

                actionsEl.appendChild(btnMerge);
                actionsEl.appendChild(btnReplace);
                card.appendChild(headerEl);
                card.appendChild(actionsEl);
                gdriveFilesContainer.appendChild(card);
            });

            if (isManualRefresh) {
                showToast('Daftar cadangan diperbarui.');
            }
        } catch (err) {
            gdriveFilesContainer.innerHTML = `<div class="gdrive-state-msg">${escapeHTML(err.message || 'Gagal memuat file dari Google Drive.')}</div>`;
        } finally {
            isGDriveLoading = false;
            if (refreshGDriveListBtn) {
                refreshGDriveListBtn.disabled = false;
                refreshGDriveListBtn.classList.remove('is-spinning');
            }
            resetMobileViewportScroll();
        }
    };

    if (gdriveBackupBtn) {
        gdriveBackupBtn.addEventListener('click', backupToGoogleDrive);
    }

    if (gdriveRestoreBtn) {
        gdriveRestoreBtn.addEventListener('click', () => loadGDriveBackupList(false));
    }

    if (refreshGDriveListBtn) {
        refreshGDriveListBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            loadGDriveBackupList(true);
        });
    }

    // 2. PICU PILIH FILE CADANGAN LOKAL
    if (btnImportMerge && backupFileInput) {
        btnImportMerge.addEventListener('click', () => {
            pendingRestoreMode = 'merge';
            backupFileInput.value = '';
            backupFileInput.click();
        });
    }

    if (btnImportReplace && backupFileInput) {
        btnImportReplace.addEventListener('click', () => {
            pendingRestoreMode = 'replace';
            backupFileInput.value = '';
            backupFileInput.click();
        });
    }

    // 3. PROSES PEMULIHAN FILE .JSON LOKAL
    if (backupFileInput) {
        backupFileInput.addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = async (event) => {
                try {
                    const parsed = JSON.parse(event.target.result);
                    closeBackupSheet();
                    await applyBackupData(parsed, pendingRestoreMode);
                } catch (err) {
                    await showAlert('Gagal Membaca File', 'Format file JSON rusak atau tidak dapat dibaca.');
                }
            };
            reader.readAsText(file);
        });
    }

    attachThousandSeparator(priceInput, true);
    syncSellPriceModeUI();
    renderDashboard();
});