// State & Presets por tamaño de papel para GARANTIZAR que NUNCA haya desbordamiento
const paperConfigs = {
    letter: {
        name: "Carta (215.9 x 279.4 mm)",
        cssPage: "letter portrait",
        pageWidth: "215.9mm",
        pageHeight: "279.4mm",
        safePrintHeight: "250mm", // Altura máxima estricta para evitar que Chrome salte de página por márgenes de impresora
        layouts: {
            rectangular: {
                cols: 2,
                rows: { compact: 6, normal: 5, large: 3 } // 12, 10, 6 boletos por hoja
            },
            square: {
                cols: 3,
                rows: { compact: 6, normal: 5, large: 4 } // 18, 15, 12 boletos por hoja (estilo cuadrado / compacto)
            }
        }
    },
    a4: {
        name: "A4 (210 x 297 mm)",
        cssPage: "A4 portrait",
        pageWidth: "210mm",
        pageHeight: "297mm",
        safePrintHeight: "268mm",
        layouts: {
            rectangular: {
                cols: 2,
                rows: { compact: 7, normal: 5, large: 3 } // 14, 10, 6 boletos por hoja
            },
            square: {
                cols: 3,
                rows: { compact: 7, normal: 5, large: 4 } // 21, 15, 12 boletos por hoja
            }
        }
    },
    legal: {
        name: "Oficio / Legal (215.9 x 355.6 mm)",
        cssPage: "legal portrait",
        pageWidth: "215.9mm",
        pageHeight: "355.6mm",
        safePrintHeight: "326mm",
        layouts: {
            rectangular: {
                cols: 2,
                rows: { compact: 8, normal: 6, large: 4 } // 16, 12, 8 boletos por hoja
            },
            square: {
                cols: 3,
                rows: { compact: 8, normal: 6, large: 5 } // 24, 18, 15 boletos por hoja
            }
        }
    }
};

const sizePresets = {
    compact: {
        name: 'Económico / Alto Volumen',
        desc: 'Económico: Filas compactadas con altura estricta para que todas las tarjetas entren en la hoja sin cortarse en el borde inferior.',
        cardPadding: 'p-1.5',
        stubPadding: 'p-1.5',
        titleSize: 'text-[11px]',
        subSize: 'text-[10px]',
        numSize: 'text-xs',
        priceSize: 'text-xs',
        imgSize: 'w-8 h-8',
        fieldGap: 'space-y-0.5',
        fieldHeight: 'h-2'
    },
    normal: {
        name: 'Estándar',
        desc: 'Estándar: Distribución óptima con suficiente espacio para rellenar a mano en el talón de la urna.',
        cardPadding: 'p-2.5',
        stubPadding: 'p-2',
        titleSize: 'text-xs font-extrabold',
        subSize: 'text-[11px]',
        numSize: 'text-sm',
        priceSize: 'text-xs',
        imgSize: 'w-11 h-11',
        fieldGap: 'space-y-1',
        fieldHeight: 'h-2.5'
    },
    large: {
        name: 'Grande / Espacioso',
        desc: 'Grande: Boletos amplios con máximo realce de la imagen del premio y campos de texto grandes.',
        cardPadding: 'p-3.5',
        stubPadding: 'p-3',
        titleSize: 'text-sm font-extrabold',
        subSize: 'text-xs',
        numSize: 'text-base font-black',
        priceSize: 'text-sm',
        imgSize: 'w-14 h-14',
        fieldGap: 'space-y-2',
        fieldHeight: 'h-4'
    }
};

const themeStyles = {
    emerald: {
        border: 'border-emerald-600',
        badgeBg: 'bg-emerald-600',
        badgeText: 'text-white',
        textAccent: 'text-emerald-700',
        bgLight: 'bg-emerald-50/40',
        stubBg: 'bg-emerald-900/5',
        watermark: 'text-emerald-950/[0.08]'
    },
    blue: {
        border: 'border-blue-600',
        badgeBg: 'bg-blue-600',
        badgeText: 'text-white',
        textAccent: 'text-blue-700',
        bgLight: 'bg-blue-50/40',
        stubBg: 'bg-blue-900/5',
        watermark: 'text-blue-950/[0.08]'
    },
    rose: {
        border: 'border-rose-600',
        badgeBg: 'bg-rose-600',
        badgeText: 'text-white',
        textAccent: 'text-rose-700',
        bgLight: 'bg-rose-50/40',
        stubBg: 'bg-rose-900/5',
        watermark: 'text-rose-950/[0.08]'
    },
    amber: {
        border: 'border-amber-600',
        badgeBg: 'bg-amber-600',
        badgeText: 'text-white',
        textAccent: 'text-amber-700',
        bgLight: 'bg-amber-50/40',
        stubBg: 'bg-amber-900/5',
        watermark: 'text-amber-950/[0.08]'
    },
    slate: {
        border: 'border-slate-800',
        badgeBg: 'bg-slate-900',
        badgeText: 'text-white',
        textAccent: 'text-slate-900',
        bgLight: 'bg-slate-100/50',
        stubBg: 'bg-slate-900/5',
        watermark: 'text-slate-950/[0.08]'
    }
};

// State
let state = {
    title: "Gran Rifa Pro-Acólitos",
    subtitle: "¡Gran Sorteo de una Nueva Cacerola!",
    price: "$0.50",
    date: "2026-07-04",
    dateEnd: "2026-07-05",
    startNum: 1,
    totalTickets: 100,
    endNum: 100,
    numMode: 'qty',
    digits: 4,
    imageSrc: null,
    theme: 'emerald',
    customColor: '#8b5cf6',
    paperSize: 'letter',
    ticketSize: 'normal',
    ticketStyle: 'rectangular' // 'rectangular' o 'square'
};

// LocalStorage Keys
const STORAGE_KEY = 'rifary_saved_projects';
const AUTOSAVE_KEY = 'rifary_autosave';

// Initialize Lucide icons
lucide.createIcons();

// Bind input listeners
document.getElementById('input-title').addEventListener('input', (e) => { state.title = e.target.value; renderTickets(); });
document.getElementById('input-subtitle').addEventListener('input', (e) => { state.subtitle = e.target.value; renderTickets(); });
document.getElementById('input-price').addEventListener('input', (e) => { state.price = e.target.value; renderTickets(); });
document.getElementById('input-date').addEventListener('input', (e) => { state.date = e.target.value; renderTickets(); });
if (document.getElementById('input-date-end')) {
    document.getElementById('input-date-end').addEventListener('input', (e) => { state.dateEnd = e.target.value; renderTickets(); });
}
document.getElementById('input-start-num').addEventListener('input', (e) => {
    state.startNum = parseInt(e.target.value) || 0;
    if (state.numMode === 'range') {
        state.totalTickets = Math.min(Math.max(1, (state.endNum - state.startNum) + 1), 500);
        state.endNum = state.startNum + state.totalTickets - 1;
        const totalInput = document.getElementById('input-total-tickets');
        if (totalInput) totalInput.value = state.totalTickets;
        const endInput = document.getElementById('input-end-num');
        if (endInput) endInput.value = state.endNum;
    } else {
        state.endNum = state.startNum + state.totalTickets - 1;
        const endInput = document.getElementById('input-end-num');
        if (endInput) endInput.value = state.endNum;
    }
    renderTickets();
});
document.getElementById('input-total-tickets').addEventListener('input', (e) => {
    state.totalTickets = Math.min(Math.max(parseInt(e.target.value) || 1, 1), 500);
    state.endNum = state.startNum + state.totalTickets - 1;
    const endInput = document.getElementById('input-end-num');
    if (endInput) endInput.value = state.endNum;
    renderTickets();
});
if (document.getElementById('input-end-num')) {
    document.getElementById('input-end-num').addEventListener('input', (e) => {
        let desiredEnd = Math.max(state.startNum, parseInt(e.target.value) || state.startNum);
        state.totalTickets = Math.min(Math.max((desiredEnd - state.startNum) + 1, 1), 500);
        state.endNum = state.startNum + state.totalTickets - 1;
        if (desiredEnd !== state.endNum) {
            e.target.value = state.endNum;
        }
        const totalInput = document.getElementById('input-total-tickets');
        if (totalInput) totalInput.value = state.totalTickets;
        renderTickets();
    });
}
document.getElementById('input-digits').addEventListener('change', (e) => { state.digits = parseInt(e.target.value); renderTickets(); });

function parseDateParts(dateStr) {
    if (!dateStr || typeof dateStr !== 'string' || !dateStr.trim()) return null;
    const str = dateStr.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) {
        const [y, m, d] = str.split('-').map(Number);
        const months = [
            'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
            'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
        ];
        return { year: y, month: m, day: d, monthName: months[m - 1], isIso: true };
    }
    return { isIso: false, raw: str };
}

function getFormattedDate() {
    const start = parseDateParts(state.date);
    const end = parseDateParts(state.dateEnd);

    if (!start) return '';

    const formatSingle = (p) => p.isIso ? `${p.day} de ${p.monthName} de ${p.year}` : p.raw;

    if (!end) {
        return formatSingle(start);
    }

    if (start.isIso && end.isIso) {
        if (start.year === end.year && start.month === end.month) {
            return `Del ${start.day} al ${end.day} de ${start.monthName} de ${start.year}`;
        }
        if (start.year === end.year) {
            return `Del ${start.day} de ${start.monthName} al ${end.day} de ${end.monthName} de ${start.year}`;
        }
        return `Del ${start.day} de ${start.monthName} de ${start.year} al ${end.day} de ${end.monthName} de ${end.year}`;
    }

    const strStart = formatSingle(start);
    const strEnd = formatSingle(end);
    if (strStart.toLowerCase().startsWith('del ')) {
        return `${strStart} al ${strEnd}`;
    }
    return `Del ${strStart} al ${strEnd}`;
}

function setPaperSize(size) {
    state.paperSize = size;
    updateButtonsLabels();
    renderTickets();
}

function setTicketStyle(style) {
    state.ticketStyle = style;

    // UI Button highlights
    document.querySelectorAll('.style-btn').forEach(btn => {
        btn.className = "style-btn flex items-center space-x-2.5 p-2.5 rounded-xl border border-slate-800 bg-slate-950 hover:border-slate-700 text-left transition-all";
        const iconBox = btn.querySelector('div:first-child');
        if (iconBox) {
            iconBox.className = "w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 text-slate-400";
        }
    });

    const activeBtn = document.getElementById(`style-${style}-btn`);
    if (activeBtn) {
        activeBtn.className = "style-btn flex items-center space-x-2.5 p-2.5 rounded-xl border-2 border-emerald-500 bg-emerald-950/20 text-left transition-all";
        const iconBox = activeBtn.querySelector('div:first-child');
        if (iconBox) {
            iconBox.className = "w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 text-emerald-400";
        }
    }

    updateButtonsLabels();
    renderTickets();
}

function setTicketSize(size) {
    state.ticketSize = size;

    // UI Button highlights
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.className = "size-btn flex flex-col items-center justify-center p-2 rounded-xl border border-slate-800 bg-slate-950 hover:border-slate-700 text-left transition-all";
    });
    const activeBtn = document.getElementById(`size-${size}-btn`);
    activeBtn.className = "size-btn flex flex-col items-center justify-center p-2 rounded-xl border-2 border-emerald-500 bg-emerald-950/20 text-left transition-all";

    updateButtonsLabels();
    renderTickets();
}

function updateButtonsLabels() {
    const cfg = paperConfigs[state.paperSize];
    const layout = cfg.layouts[state.ticketStyle || 'rectangular'];
    const cols = layout.cols;

    document.getElementById('label-compact-qty').textContent = `${layout.rows.compact * cols} por hoja`;
    document.getElementById('label-normal-qty').textContent = `${layout.rows.normal * cols} por hoja`;
    document.getElementById('label-large-qty').textContent = `${layout.rows.large * cols} por hoja`;

    const preset = sizePresets[state.ticketSize] || sizePresets.normal;
    const styleName = state.ticketStyle === 'square' ? 'Cuadrado Compacto (3 col)' : 'Rectangular (2 col)';
    document.getElementById('size-desc-text').textContent = `${preset.name} en ${cfg.name} (${styleName}): ${layout.rows[state.ticketSize] * cols} boletos por hoja.`;
}

// Image file upload
document.getElementById('input-image').addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (event) {
            state.imageSrc = event.target.result;
            document.getElementById('logo-preview-thumb').src = state.imageSrc;
            document.getElementById('logo-preview-thumb').classList.remove('hidden');
            document.getElementById('image-preview-wrapper').classList.add('hidden');
            document.getElementById('btn-remove-logo').classList.remove('hidden');
            renderTickets();
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById('btn-remove-logo').addEventListener('click', function (e) {
    e.stopPropagation();
    state.imageSrc = null;
    document.getElementById('input-image').value = '';
    document.getElementById('logo-preview-thumb').classList.add('hidden');
    document.getElementById('image-preview-wrapper').classList.remove('hidden');
    document.getElementById('btn-remove-logo').classList.add('hidden');
    renderTickets();
});

function hexToRgba(hex, alpha) {
    let r = 0, g = 0, b = 0;
    hex = (hex || '#8b5cf6').replace('#', '');
    if (hex.length === 3) {
        r = parseInt(hex[0] + hex[0], 16);
        g = parseInt(hex[1] + hex[1], 16);
        b = parseInt(hex[2] + hex[2], 16);
    } else if (hex.length === 6) {
        r = parseInt(hex.slice(0, 2), 16);
        g = parseInt(hex.slice(2, 4), 16);
        b = parseInt(hex.slice(4, 6), 16);
    }
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getThemeStyles(state) {
    if (state.theme === 'custom') {
        const hex = state.customColor || '#8b5cf6';
        return {
            border: '',
            badgeBg: '',
            badgeText: 'text-white',
            textAccent: '',
            bgLight: '',
            stubBg: '',
            watermark: '',
            styleBorder: `border-color: ${hex}; `,
            styleBadgeBg: `background-color: ${hex}; color: #ffffff; `,
            styleTextAccent: `color: ${hex}; `,
            styleBgLight: `background-color: ${hexToRgba(hex, 0.08)}; `,
            styleStubBg: `background-color: ${hexToRgba(hex, 0.05)}; border-color: ${hex}; `,
            styleWatermark: `color: ${hexToRgba(hex, 0.08)}; `
        };
    }
    const t = themeStyles[state.theme] || themeStyles.emerald;
    return {
        ...t,
        styleBorder: '',
        styleBadgeBg: '',
        styleTextAccent: '',
        styleBgLight: '',
        styleStubBg: '',
        styleWatermark: ''
    };
}

function onCustomColorChange(e) {
    state.customColor = e.target.value;
    const circle = document.getElementById('custom-color-circle');
    if (circle) circle.style.background = state.customColor;
    setTheme('custom');
}

function setTheme(theme) {
    state.theme = theme;

    const activeConfigs = {
        emerald: "border-2 border-emerald-500 bg-emerald-950/50 text-emerald-300 shadow-lg shadow-emerald-500/10 font-bold",
        blue: "border-2 border-blue-500 bg-blue-950/50 text-blue-300 shadow-lg shadow-blue-500/10 font-bold",
        rose: "border-2 border-rose-500 bg-rose-950/50 text-rose-300 shadow-lg shadow-rose-500/10 font-bold",
        amber: "border-2 border-amber-500 bg-amber-950/50 text-amber-300 shadow-lg shadow-amber-500/10 font-bold",
        slate: "border-2 border-slate-400 bg-slate-800 text-white shadow-lg shadow-slate-900/50 font-bold",
        custom: "border-2 border-purple-500 bg-purple-950/50 text-purple-300 shadow-lg shadow-purple-500/10 font-bold"
    };

    const inactiveConfigs = {
        emerald: "border border-slate-800 bg-slate-950/80 hover:bg-emerald-950/20 hover:border-emerald-500/50 text-slate-300 hover:text-emerald-300 font-medium",
        blue: "border border-slate-800 bg-slate-950/80 hover:bg-blue-950/20 hover:border-blue-500/50 text-slate-300 hover:text-blue-300 font-medium",
        rose: "border border-slate-800 bg-slate-950/80 hover:bg-rose-950/20 hover:border-rose-500/50 text-slate-300 hover:text-rose-300 font-medium",
        amber: "border border-slate-800 bg-slate-950/80 hover:bg-amber-950/20 hover:border-amber-500/50 text-slate-300 hover:text-amber-300 font-medium",
        slate: "border border-slate-800 bg-slate-950/80 hover:bg-slate-800/60 hover:border-slate-600 text-slate-300 hover:text-white font-medium",
        custom: "border border-slate-800 bg-slate-950/80 hover:bg-purple-950/20 hover:border-purple-500/50 text-slate-300 hover:text-purple-300 font-medium"
    };

    document.querySelectorAll('.theme-btn').forEach(btn => {
        const t = btn.dataset.theme;
        const checkIcon = btn.querySelector('.theme-check');
        const baseClasses = "theme-btn flex items-center space-x-2.5 p-2.5 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] text-left ";

        if (t === theme) {
            btn.className = baseClasses + (activeConfigs[t] || activeConfigs.emerald);
            if (checkIcon) {
                checkIcon.classList.remove('scale-0');
                checkIcon.classList.add('scale-100');
            }
        } else {
            btn.className = baseClasses + (inactiveConfigs[t] || inactiveConfigs.emerald);
            if (checkIcon) {
                checkIcon.classList.remove('scale-100');
                checkIcon.classList.add('scale-0');
            }
        }
    });

    if (theme === 'custom' && state.customColor) {
        const circle = document.getElementById('custom-color-circle');
        if (circle) circle.style.background = state.customColor;
        const inputColor = document.getElementById('input-custom-color');
        if (inputColor) inputColor.value = state.customColor;
    }

    renderTickets();
}

function formatNum(num) {
    return String(num).padStart(state.digits, '0');
}

function setNumMode(mode) {
    state.numMode = mode;
    const qtyBtn = document.getElementById('mode-qty-btn');
    const rangeBtn = document.getElementById('mode-range-btn');
    const fieldTotal = document.getElementById('field-total-tickets');
    const fieldEnd = document.getElementById('field-end-num');

    if (mode === 'qty') {
        if (qtyBtn) qtyBtn.className = "py-1.5 px-2 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold flex items-center justify-center space-x-1.5 shadow-sm transition-all";
        if (rangeBtn) rangeBtn.className = "py-1.5 px-2 rounded-lg text-slate-400 hover:text-white flex items-center justify-center space-x-1.5 transition-all border border-transparent";
        if (fieldTotal) fieldTotal.classList.remove('hidden');
        if (fieldEnd) fieldEnd.classList.add('hidden');
    } else {
        if (rangeBtn) rangeBtn.className = "py-1.5 px-2 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold flex items-center justify-center space-x-1.5 shadow-sm transition-all";
        if (qtyBtn) qtyBtn.className = "py-1.5 px-2 rounded-lg text-slate-400 hover:text-white flex items-center justify-center space-x-1.5 transition-all border border-transparent";
        if (fieldEnd) fieldEnd.classList.remove('hidden');
        if (fieldTotal) fieldTotal.classList.add('hidden');

        // Sync endNum from current totalTickets
        state.endNum = state.startNum + state.totalTickets - 1;
        const endInput = document.getElementById('input-end-num');
        if (endInput) endInput.value = state.endNum;
    }
    updateSequenceInfo();
}

function fillCurrentSheet() {
    const paper = paperConfigs[state.paperSize];
    const layout = paper.layouts[state.ticketStyle || 'rectangular'];
    const ticketsPerPage = layout.cols * layout.rows[state.ticketSize];
    const remainder = state.totalTickets % ticketsPerPage;

    if (remainder > 0) {
        const missing = ticketsPerPage - remainder;
        const newTotal = Math.min(state.totalTickets + missing, 500);

        state.totalTickets = newTotal;
        state.endNum = state.startNum + state.totalTickets - 1;

        const totalInput = document.getElementById('input-total-tickets');
        if (totalInput) totalInput.value = state.totalTickets;
        const endInput = document.getElementById('input-end-num');
        if (endInput) endInput.value = state.endNum;

        renderTickets();
    }
}

function updateSequenceInfo() {
    const infoText = document.getElementById('num-sequence-text');
    const startStr = formatNum(state.startNum);
    const endStr = formatNum(state.startNum + state.totalTickets - 1);

    if (infoText) {
        infoText.textContent = `Se generarán ${state.totalTickets} boletos: del N° ${startStr} al N° ${endStr}`;
    }

    // Formatear el título del documento para que al imprimir/Guardar como PDF sugiera un nombre limpio y descriptivo
    const cleanTitle = (state.title || 'Rifary').trim().replace(/[\\/:*?"<>|]/g, '-');
    document.title = `${cleanTitle} (Boletos ${startStr} al ${endStr})`;
}

let renderJobId = 0;
let isGenerating = false;
let printRequestedAfterRender = false;

async function renderTickets() {
    const currentJobId = ++renderJobId;
    isGenerating = true;

    const container = document.getElementById('printable-area');
    container.innerHTML = '';

    const badge = document.getElementById('render-progress-badge');
    if (badge) {
        badge.classList.remove('hidden');
        badge.textContent = "⚡ Generando...";
    }

    const paper = paperConfigs[state.paperSize];
    const layout = paper.layouts[state.ticketStyle || 'rectangular'];
    const preset = sizePresets[state.ticketSize] || sizePresets.normal;
    const theme = getThemeStyles(state);

    // Inject dynamic @page CSS
    document.getElementById('dynamic-page-style').innerHTML = `@page { size: ${paper.cssPage}; margin: 8mm; }`;

    const cols = layout.cols;
    const rows = layout.rows[state.ticketSize];
    const ticketsPerPage = cols * rows;
    const totalPages = Math.ceil(state.totalTickets / ticketsPerPage);

    document.getElementById('page-count-badge').textContent = `${totalPages} Página(s) • ${state.totalTickets} Tickets`;
    document.getElementById('tickets-per-sheet').textContent = ticketsPerPage;
    document.getElementById('paper-size-label').textContent = `${paper.name} (${state.ticketStyle === 'square' ? 'Cuadrado' : 'Rectangular'})`;

    updateSequenceInfo();

    // Check if last page has empty slots
    const remainder = state.totalTickets % ticketsPerPage;
    const btnFillSheet = document.getElementById('btn-fill-sheet');
    const previewBtnFill = document.getElementById('preview-btn-fill');

    if (remainder > 0 && state.totalTickets < 500) {
        const missing = ticketsPerPage - remainder;
        const possibleAdd = Math.min(missing, 500 - state.totalTickets);

        if (possibleAdd > 0) {
            if (btnFillSheet) {
                btnFillSheet.classList.remove('hidden');
                document.getElementById('fill-sheet-desc').textContent = `¡Quedan ${missing} espacios en la última hoja!`;
                document.getElementById('fill-sheet-action').textContent = `✨ Completar (+${possibleAdd})`;
            }
            if (previewBtnFill) {
                previewBtnFill.classList.remove('hidden');
                document.getElementById('preview-fill-text').textContent = `Completar Hoja (+${possibleAdd})`;
            }
        } else {
            if (btnFillSheet) btnFillSheet.classList.add('hidden');
            if (previewBtnFill) previewBtnFill.classList.add('hidden');
        }
    } else {
        if (btnFillSheet) btnFillSheet.classList.add('hidden');
        if (previewBtnFill) previewBtnFill.classList.add('hidden');
    }

    let currentTicketIndex = 0;
    const formattedDate = getFormattedDate();

    for (let page = 0; page < totalPages; page++) {
        if (currentJobId !== renderJobId) {
            return;
        }
        // Page sheet representation
        const pageEl = document.createElement('div');
        pageEl.className = "page-sheet bg-white text-slate-900 shadow-2xl rounded-sm p-5 flex flex-col justify-between relative border border-slate-300 shrink-0";

        // Establecemos dimensiones exactas para que coincidan con el papel y NUNCA desborden
        pageEl.style.width = paper.pageWidth;
        pageEl.style.height = paper.safePrintHeight;
        pageEl.style.maxHeight = paper.safePrintHeight;
        pageEl.style.overflow = "hidden";

        // Grid layout inside page
        const gridEl = document.createElement('div');
        gridEl.className = `grid gap-2 w-full flex-1 overflow-hidden`;
        gridEl.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
        gridEl.style.gridTemplateRows = `repeat(${rows}, minmax(0, 1fr))`;

        for (let i = 0; i < ticketsPerPage; i++) {
            if (currentTicketIndex >= state.totalTickets) {
                const emptySlot = document.createElement('div');
                gridEl.appendChild(emptySlot);
                continue;
            }

            const ticketNum = formatNum(state.startNum + currentTicketIndex);

            // Create Ticket Card
            const ticketEl = document.createElement('div');

            if (state.ticketStyle === 'square') {
                // TICKET CUADRADO / COMPACTO (3 columnas, división superior/inferior optimizada 56% / 44%)
                ticketEl.className = `ticket-card border ${theme.border} rounded-md flex flex-col overflow-hidden ${theme.bgLight} relative shadow-xs h-full`;
                if (theme.styleBorder || theme.styleBgLight) {
                    ticketEl.style.cssText = theme.styleBorder + theme.styleBgLight;
                }

                const topMainHtml = `
                    <div class="h-[56%] ${preset.cardPadding} flex flex-col justify-between relative overflow-hidden">
                        <!-- Marca de Agua Copia 1 -->
                        <div class="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
                            <span class="font-mono font-black ${theme.watermark} -rotate-12 tracking-tighter select-none" style="font-size: 2.8rem; line-height: 1; ${theme.styleWatermark}">
                                ${ticketNum}
                            </span>
                        </div>

                        <!-- Top bar: Number & Price -->
                        <div class="flex items-start justify-between pb-0.5 relative z-10">
                            <div class="pr-1 min-w-0">
                                <span class="text-[6.5px] font-bold uppercase tracking-wider text-slate-400 block leading-none">Boleto Rifa</span>
                                <h3 class="${preset.titleSize} leading-tight text-slate-900 line-clamp-1 mt-0.5">${state.title}</h3>
                            </div>
                            <div class="text-right flex flex-col items-end shrink-0">
                                <span class="font-mono ${preset.numSize} font-black px-1.5 py-0.5 rounded ${theme.badgeBg} ${theme.badgeText} shadow-xs leading-none" style="${theme.styleBadgeBg}">
                                    N° ${ticketNum}
                                </span>
                                <span class="font-bold ${preset.priceSize} ${theme.textAccent} mt-0.5 leading-none" style="${theme.styleTextAccent}">${state.price}</span>
                            </div>
                        </div>

                        <!-- Middle area: Subtitle & Image -->
                        <div class="flex items-center space-x-1.5 py-0.5 flex-1 overflow-hidden relative z-10">
                            ${state.imageSrc ? `
                                <div class="${preset.imgSize} shrink-0 rounded border border-slate-200 bg-white p-0.5 flex items-center justify-center shadow-xs">
                                    <img src="${state.imageSrc}" class="max-w-full max-h-full object-contain" alt="Premio">
                                </div>
                            ` : ''}
                            <div class="flex-1 min-w-0">
                                <p class="${preset.subSize} text-slate-700 font-medium leading-tight line-clamp-2">${state.subtitle}</p>
                                <p class="text-[7.5px] text-slate-500 mt-0.5 flex items-center leading-none">
                                    <span class="inline-block w-1.5 h-1.5 rounded-full ${theme.badgeBg} mr-1 shrink-0" style="${theme.styleBadgeBg}"></span>
                                    <span class="truncate">Sorteo: ${formattedDate}</span>
                                </p>
                            </div>
                        </div>

                        <!-- Footer -->
                        <div class="pt-0.5 flex justify-between items-center text-[7px] text-slate-400 relative z-10">
                            <span class="truncate pr-1">Conserve su boleto</span>
                            <span class="font-semibold text-slate-600 shrink-0">Copia 1</span>
                        </div>
                    </div>
                `;

                const bottomStubHtml = `
                    <div class="h-[44%] ${preset.stubPadding} border-t border-dashed ${theme.border} ${theme.stubBg} flex flex-col justify-between text-left relative overflow-hidden" style="${theme.styleStubBg}">
                        <!-- Marca de Agua Copia 2 -->
                        <div class="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
                            <span class="font-mono font-black ${theme.watermark} -rotate-12 tracking-tighter select-none" style="font-size: 1.8rem; line-height: 1; ${theme.styleWatermark}">
                                ${ticketNum}
                            </span>
                        </div>

                        <!-- Scissor cut indicator -->
                        <div class="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[8px] text-slate-400 shadow-xs z-20">
                            ✂
                        </div>

                        <div class="flex items-center justify-between relative z-10">
                            <span class="text-[7px] font-bold uppercase tracking-wider text-slate-500">Talón Urna</span>
                            <span class="font-mono font-bold text-[9px] ${theme.textAccent}" style="${theme.styleTextAccent}">N° ${ticketNum}</span>
                        </div>

                        <div class="grid grid-cols-2 gap-1.5 my-0.5 text-[8px] text-slate-700 relative z-10 flex-1 flex flex-col justify-center">
                            <div class="border-b border-slate-300 pb-0.5 flex flex-col justify-end">
                                <span class="text-slate-400 block text-[7px] leading-none mb-0.5">Nombre:</span>
                                <div class="${preset.fieldHeight}"></div>
                            </div>
                            <div class="border-b border-slate-300 pb-0.5 flex flex-col justify-end">
                                <span class="text-slate-400 block text-[7px] leading-none mb-0.5">Teléfono:</span>
                                <div class="${preset.fieldHeight}"></div>
                            </div>
                        </div>
                    </div>
                `;

                ticketEl.innerHTML = topMainHtml + bottomStubHtml;
            } else {
                // TALONARIO RECTANGULAR CLÁSICO (2 columnas, talón izquierdo, boleto derecho)
                ticketEl.className = `ticket-card border ${theme.border} rounded-md flex overflow-hidden ${theme.bgLight} relative shadow-xs h-full`;
                if (theme.styleBorder || theme.styleBgLight) {
                    ticketEl.style.cssText = theme.styleBorder + theme.styleBgLight;
                }

                // Left Side: Stub
                const stubHtml = `
                    <div class="w-[33%] ${preset.stubPadding} border-r border-dashed ${theme.border} ${theme.stubBg} flex flex-col justify-between text-left relative overflow-hidden" style="${theme.styleStubBg}">
                        <!-- Marca de Agua Copia 2 -->
                        <div class="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
                            <span class="font-mono font-black ${theme.watermark} -rotate-12 tracking-tighter select-none" style="font-size: 2.2rem; line-height: 1; ${theme.styleWatermark}">
                                ${ticketNum}
                            </span>
                        </div>

                        <div class="relative z-10">
                            <div class="flex items-center justify-between">
                                <span class="text-[8px] font-bold uppercase tracking-wider text-slate-500">Talón / Urna</span>
                                <span class="font-mono font-bold text-[11px] ${theme.textAccent}" style="${theme.styleTextAccent}">N° ${ticketNum}</span>
                            </div>
                            <h4 class="font-bold text-[10px] leading-tight text-slate-800 line-clamp-1 mt-0.5">${state.title}</h4>
                        </div>

                        <div class="${preset.fieldGap} my-0.5 text-[9px] text-slate-700 relative z-10">
                            <div class="border-b border-slate-300 pb-0.5">
                                <span class="text-slate-400 block text-[8px] leading-none">Nombre:</span>
                                <div class="${preset.fieldHeight}"></div>
                            </div>
                            <div class="border-b border-slate-300 pb-0.5">
                                <span class="text-slate-400 block text-[8px] leading-none">Teléfono:</span>
                                <div class="${preset.fieldHeight}"></div>
                            </div>
                        </div>

                        <div class="flex justify-between items-center text-[9px] font-semibold text-slate-600 pt-0.5 border-t border-slate-200/50 relative z-10">
                            <span>Valor: ${state.price}</span>
                            <span class="text-[8px] text-slate-400">Copia 2</span>
                        </div>
                    </div>
                `;

                // Right Side: Main Ticket
                const mainTicketHtml = `
                    <div class="w-[67%] ${preset.cardPadding} flex flex-col justify-between relative overflow-hidden">
                        <!-- Marca de Agua Copia 1 -->
                        <div class="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
                            <span class="font-mono font-black ${theme.watermark} -rotate-12 tracking-tighter select-none" style="font-size: 3.5rem; line-height: 1; ${theme.styleWatermark}">
                                ${ticketNum}
                            </span>
                        </div>

                        <!-- Top bar: Number & Price -->
                        <div class="flex items-start justify-between border-b border-slate-200/80 pb-1 relative z-10">
                            <div class="pr-1 min-w-0">
                                <span class="text-[8px] font-semibold uppercase tracking-wider text-slate-400 block leading-none">Boleto de Rifa</span>
                                <h3 class="${preset.titleSize} leading-tight text-slate-900 line-clamp-1 mt-0.5">${state.title}</h3>
                            </div>
                            <div class="text-right flex flex-col items-end shrink-0">
                                <span class="font-mono ${preset.numSize} font-black px-1.5 py-0.5 rounded ${theme.badgeBg} ${theme.badgeText} shadow-xs leading-none" style="${theme.styleBadgeBg}">
                                    N° ${ticketNum}
                                </span>
                                <span class="font-bold ${preset.priceSize} ${theme.textAccent} mt-0.5 leading-none" style="${theme.styleTextAccent}">${state.price}</span>
                            </div>
                        </div>

                        <!-- Middle area: Subtitle & Image -->
                        <div class="flex items-center space-x-2.5 py-1 flex-1 overflow-hidden relative z-10">
                            ${state.imageSrc ? `
                                <div class="${preset.imgSize} shrink-0 rounded border border-slate-200 bg-white p-0.5 flex items-center justify-center shadow-xs">
                                    <img src="${state.imageSrc}" class="max-w-full max-h-full object-contain" alt="Premio">
                                </div>
                            ` : ''}
                            <div class="flex-1 min-w-0">
                                <p class="${preset.subSize} text-slate-700 font-medium leading-tight line-clamp-2">${state.subtitle}</p>
                                <p class="text-[9px] text-slate-500 mt-1 flex items-center leading-none">
                                    <span class="inline-block w-1.5 h-1.5 rounded-full ${theme.badgeBg} mr-1 shrink-0" style="${theme.styleBadgeBg}"></span>
                                    <span class="truncate">Sorteo: ${formattedDate}</span>
                                </p>
                            </div>
                        </div>

                        <!-- Footer: Instructions / Note -->
                        <div class="border-t border-slate-200/80 pt-1 flex justify-between items-center text-[8px] text-slate-400 relative z-10">
                            <span class="truncate pr-1">Conserve este boleto</span>
                            <span class="font-semibold text-slate-600 shrink-0">Copia 1 Comprador</span>
                        </div>

                        <!-- Scissor icon cut indicator -->
                        <div class="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[8px] text-slate-400 shadow-xs z-20">
                            ✂
                        </div>
                    </div>
                `;

                ticketEl.innerHTML = stubHtml + mainTicketHtml;
            }

            gridEl.appendChild(ticketEl);
            currentTicketIndex++;
        }

        pageEl.appendChild(gridEl);

        // Page footer numbering
        const pageFooter = document.createElement('div');
        pageFooter.className = "text-center text-[9px] text-slate-400 mt-1.5 border-t border-slate-200 pt-1 flex justify-between shrink-0";
        pageFooter.innerHTML = `<span>Rifary • Papel: ${paper.name}</span><span>Hoja ${page + 1} de ${totalPages}</span>`;
        pageEl.appendChild(pageFooter);

        container.appendChild(pageEl);

        if (page > 0 && page % 3 === 0) {
            if (badge) badge.textContent = `⚡ Generando... ${Math.round(((page + 1) / totalPages) * 100)}%`;
            await new Promise(resolve => setTimeout(resolve, 0));
        }
    }

    if (currentJobId !== renderJobId) return;

    if (badge) badge.classList.add('hidden');
    isGenerating = false;

    lucide.createIcons();
    autoSaveCurrentState();

    if (printRequestedAfterRender) {
        printRequestedAfterRender = false;
        window.print();
    }
}

function printTalonario() {
    if (isGenerating) {
        printRequestedAfterRender = true;
        const badge = document.getElementById('render-progress-badge');
        if (badge) {
            badge.classList.remove('hidden');
            badge.textContent = "⚡ Preparando impresión...";
        }
    } else {
        window.print();
    }
}

// LocalStorage Projects Management
function getSavedProjects() {
    try {
        let data = localStorage.getItem(STORAGE_KEY);
        if (!data) {
            data = localStorage.getItem('rafflecraft_saved_projects');
            if (data) {
                localStorage.setItem(STORAGE_KEY, data);
                localStorage.removeItem('rafflecraft_saved_projects');
            }
        }
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error("Error loading projects from localStorage", e);
        return [];
    }
}

function saveProjectsToStorage(projects) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
        updateSavedCountBadge();
    } catch (e) {
        console.error("Error saving projects to localStorage", e);
        showToast("Error de almacenamiento", "El almacenamiento de tu navegador está lleno.");
    }
}

function updateSavedCountBadge() {
    const projects = getSavedProjects();
    const badge = document.getElementById('saved-count-badge');
    if (badge) {
        badge.textContent = projects.length;
    }
}

function autoSaveCurrentState() {
    try {
        localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(state));
    } catch (e) {
        // Silent fail for autosave
    }
}

function restoreAutoSave() {
    try {
        let data = localStorage.getItem(AUTOSAVE_KEY);
        if (!data) {
            data = localStorage.getItem('rafflecraft_autosave');
            if (data) {
                localStorage.setItem(AUTOSAVE_KEY, data);
                localStorage.removeItem('rafflecraft_autosave');
            }
        }
        if (data) {
            const savedState = JSON.parse(data);
            state = { ...state, ...savedState };

            // Populate form inputs
            if (document.getElementById('input-title')) document.getElementById('input-title').value = state.title || '';
            if (document.getElementById('input-subtitle')) document.getElementById('input-subtitle').value = state.subtitle || '';
            if (document.getElementById('input-price')) document.getElementById('input-price').value = state.price || '';
            function toIsoDate(val, defaultDate = '') {
                if (!val || typeof val !== 'string') return defaultDate;
                if (/^\d{4}-\d{2}-\d{2}$/.test(val.trim())) return val.trim();
                return defaultDate;
            }
            if (document.getElementById('input-date')) {
                const isoVal = toIsoDate(state.date, '2026-07-04');
                document.getElementById('input-date').value = isoVal;
                state.date = isoVal;
            }
            if (document.getElementById('input-date-end')) {
                const isoVal = toIsoDate(state.dateEnd, '');
                document.getElementById('input-date-end').value = isoVal;
                state.dateEnd = isoVal;
            }
            if (document.getElementById('input-start-num')) document.getElementById('input-start-num').value = state.startNum || 1;
            if (document.getElementById('input-total-tickets')) document.getElementById('input-total-tickets').value = state.totalTickets || 100;
            if (document.getElementById('input-digits')) document.getElementById('input-digits').value = state.digits || 4;
            if (document.getElementById('input-paper-size')) document.getElementById('input-paper-size').value = state.paperSize || 'letter';

            if (state.imageSrc) {
                const thumb = document.getElementById('logo-preview-thumb');
                if (thumb) {
                    thumb.src = state.imageSrc;
                    thumb.classList.remove('hidden');
                    document.getElementById('image-preview-wrapper').classList.add('hidden');
                    document.getElementById('btn-remove-logo').classList.remove('hidden');
                }
            }

            setTheme(state.theme || 'emerald');
            setTicketSize(state.ticketSize || 'normal');
            setTicketStyle(state.ticketStyle || 'rectangular');
            setPaperSize(state.paperSize || 'letter');
        }
    } catch (e) {
        console.error("Error restoring autosave", e);
    }
}

function saveCurrentProject() {
    const projects = getSavedProjects();
    const newProject = {
        id: Date.now(),
        name: state.title || "Rifa sin título",
        dateSaved: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        totalTickets: state.totalTickets,
        ticketStyle: state.ticketStyle || 'rectangular',
        paperSize: state.paperSize || 'letter',
        stateData: { ...state }
    };

    projects.unshift(newProject);
    saveProjectsToStorage(projects);
    showToast("¡Talonario Guardado!", `"${newProject.name}" guardado en Mis Talonarios.`);
}

function loadProject(id) {
    const projects = getSavedProjects();
    const project = projects.find(p => p.id === id);
    if (project && project.stateData) {
        state = { ...project.stateData };
        localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(state));
        closeProjectsModal();
        restoreAutoSave();
        showToast("Proyecto Cargado", `Se cargó "${project.name}" en el editor.`);
    }
}

function deleteProject(id) {
    let projects = getSavedProjects();
    projects = projects.filter(p => p.id !== id);
    saveProjectsToStorage(projects);
    renderSavedProjectsModal();
    showToast("Eliminado", "El proyecto ha sido eliminado.");
}

function duplicateProject(id) {
    const projects = getSavedProjects();
    const project = projects.find(p => p.id === id);
    if (project) {
        const copy = {
            ...project,
            id: Date.now(),
            name: `${project.name} (Copia)`,
            dateSaved: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
        };
        projects.unshift(copy);
        saveProjectsToStorage(projects);
        renderSavedProjectsModal();
        showToast("Duplicado", `Se creó una copia de "${project.name}".`);
    }
}

function createNewTalonario() {
    if (confirm("¿Deseas generar un nuevo talonario desde cero? (Tu diseño actual está asegurado en autoguardado)")) {
        state = {
            title: "Gran Rifa Pro-Acólitos",
            subtitle: "¡Gran Sorteo de una Nueva Cacerola!",
            price: "$0.50",
            date: "2026-07-04",
            dateEnd: "2026-07-05",
            startNum: 1,
            totalTickets: 100,
            endNum: 100,
            numMode: 'qty',
            digits: 4,
            imageSrc: null,
            theme: 'emerald',
            customColor: '#8b5cf6',
            paperSize: 'letter',
            ticketSize: 'normal',
            ticketStyle: 'rectangular'
        };

        if (document.getElementById('input-title')) document.getElementById('input-title').value = state.title;
        if (document.getElementById('input-subtitle')) document.getElementById('input-subtitle').value = state.subtitle;
        if (document.getElementById('input-price')) document.getElementById('input-price').value = state.price;
        if (document.getElementById('input-date')) document.getElementById('input-date').value = state.date;
        if (document.getElementById('input-date-end')) document.getElementById('input-date-end').value = state.dateEnd;
        if (document.getElementById('input-start-num')) document.getElementById('input-start-num').value = state.startNum;
        if (document.getElementById('input-total-tickets')) document.getElementById('input-total-tickets').value = state.totalTickets;
        if (document.getElementById('input-end-num')) document.getElementById('input-end-num').value = state.endNum;
        if (document.getElementById('input-digits')) document.getElementById('input-digits').value = state.digits;
        if (document.getElementById('input-paper-size')) document.getElementById('input-paper-size').value = state.paperSize;

        const thumb = document.getElementById('logo-preview-thumb');
        if (thumb) {
            thumb.src = '';
            thumb.classList.add('hidden');
            if (document.getElementById('image-preview-wrapper')) document.getElementById('image-preview-wrapper').classList.remove('hidden');
            if (document.getElementById('btn-remove-logo')) document.getElementById('btn-remove-logo').classList.add('hidden');
        }

        setTheme(state.theme);
        setTicketSize(state.ticketSize);
        setTicketStyle(state.ticketStyle);
        setPaperSize(state.paperSize);
        setNumMode(state.numMode);

        autoSaveCurrentState();
        renderTickets();
        showToast("¡Nuevo Talonario!", "Se han restablecido los valores para crear un diseño desde cero.");
    }
}

function openProjectsModal() {
    renderSavedProjectsModal();
    const modal = document.getElementById('projects-modal');
    const card = document.getElementById('projects-modal-card');
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        card.classList.remove('scale-95');
    }, 10);
}

function closeProjectsModal() {
    const modal = document.getElementById('projects-modal');
    const card = document.getElementById('projects-modal-card');
    modal.classList.add('opacity-0');
    card.classList.add('scale-95');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

function renderSavedProjectsModal() {
    const list = document.getElementById('saved-projects-list');
    const projects = getSavedProjects();

    if (projects.length === 0) {
        list.innerHTML = `
            <div class="py-12 text-center flex flex-col items-center justify-center space-y-3 bg-slate-950/40 rounded-2xl border border-dashed border-slate-800">
                <div class="w-12 h-12 rounded-2xl bg-slate-800/80 flex items-center justify-center text-slate-500">
                    <i data-lucide="folder-open" class="w-6 h-6"></i>
                </div>
                <div>
                    <h4 class="text-sm font-bold text-white">No hay proyectos guardados</h4>
                    <p class="text-xs text-slate-400 mt-1 max-w-sm">Haz clic en el botón verde "Guardar Talonario Actual" en la barra lateral para guardar tus configuraciones.</p>
                </div>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    list.innerHTML = projects.map(p => `
        <div class="bg-slate-950/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 flex items-center justify-between transition-all">
            <div class="flex items-start space-x-3.5 min-w-0">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <i data-lucide="${p.ticketStyle === 'square' ? 'grid' : 'layout-list'}" class="w-5 h-5"></i>
                </div>
                <div class="min-w-0">
                    <h4 class="text-sm font-bold text-white truncate">${p.name}</h4>
                    <div class="flex items-center space-x-2 text-xs text-slate-400 mt-0.5">
                        <span>${p.totalTickets} boletos</span>
                        <span>•</span>
                        <span class="capitalize">${p.ticketStyle === 'square' ? 'Cuadrado' : 'Rectangular'}</span>
                        <span>•</span>
                        <span class="text-slate-500">${p.dateSaved}</span>
                    </div>
                </div>
            </div>
            
            <div class="flex items-center space-x-2 shrink-0 ml-4">
                <button onclick="loadProject(${p.id})" class="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center space-x-1.5 shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]">
                    <i data-lucide="folder-open" class="w-3.5 h-3.5"></i>
                    <span>Cargar</span>
                </button>
                <button onclick="duplicateProject(${p.id})" title="Duplicar" class="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-800 transition-colors">
                    <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                </button>
                <button onclick="deleteProject(${p.id})" title="Eliminar" class="p-2 bg-slate-900 hover:bg-red-950/50 text-slate-400 hover:text-red-400 rounded-xl border border-slate-800 hover:border-red-500/30 transition-colors">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
            </div>
        </div>
    `).join('');

    lucide.createIcons();
}

let toastTimeout;
function showToast(title, msg) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;

    document.getElementById('toast-title').textContent = title;
    document.getElementById('toast-msg').textContent = msg;

    toast.classList.remove('translate-y-20', 'opacity-0');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 4000);
}

// Initial render
updateSavedCountBadge();
restoreAutoSave();
updateButtonsLabels();
renderTickets();
