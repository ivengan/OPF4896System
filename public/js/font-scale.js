/**
 * OPF4896 Shared Font Magnification & High-Contrast Accessibility Helper
 *
 * Per-device preference stored in localStorage:
 *   - opf_font_scale: 'normal' (100%) | 'large' (120%) | 'xlarge' (140%)
 *   - opf_high_contrast: 'true' | 'false'
 *
 * Step mechanism:
 *   - Normal (100%) -> '+' -> Large (120%, high-contrast ON) -> '+' -> Extra Large (140%, high-contrast ON)
 *   - Extra Large (140%) -> '-' -> Large (120%, high-contrast ON) -> '-' -> Normal (100%, high-contrast OFF)
 *
 * Auto-mounts a compact bottom-right floating control (Aa - +) on every page
 * unless data-floating="false" is set on the script tag (e.g., setting.html)
 * or the page is loaded inside a same-origin parent that already hosts OPFFontScale.
 */
(function (global) {
    'use strict';

    const SCALE_KEY = 'opf_font_scale';
    const CONTRAST_KEY = 'opf_high_contrast';
    const STYLE_ID = 'opf-font-scale-style';
    const FLOATING_BAR_ID = 'opf-floating-font-bar';
    const VALID_SCALES = ['normal', 'large', 'xlarge'];
    const SCALE_PCT_LABELS = { normal: '100%', large: '120%', xlarge: '140%' };

    const currentScript = document.currentScript;
    const disableFloating = Boolean(
        currentScript && currentScript.getAttribute('data-floating') === 'false'
    );

    const SHARED_CSS = `
/* === OPF Font Magnification (3-tier) === */
html[data-font-scale="normal"] {
    font-size: 100%;
}
html[data-font-scale="large"] {
    font-size: 120% !important;
}
html[data-font-scale="xlarge"] {
    font-size: 140% !important;
}

/* Improved readability, spacing & touch targets in Large / Extra-Large modes */
html[data-font-scale="large"] body,
html[data-font-scale="xlarge"] body {
    line-height: 1.5;
}

html[data-font-scale="large"] button:not(.opf-fs-btn):not(.opf-fb-btn):not([data-fs-compact]),
html[data-font-scale="large"] input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]),
html[data-font-scale="large"] select,
html[data-font-scale="large"] textarea {
    min-height: 48px;
}

html[data-font-scale="xlarge"] button:not(.opf-fs-btn):not(.opf-fb-btn):not([data-fs-compact]),
html[data-font-scale="xlarge"] input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]),
html[data-font-scale="xlarge"] select,
html[data-font-scale="xlarge"] textarea {
    min-height: 54px;
}

/* Larger checkbox/radio targets for presbyopia & touch accuracy */
html[data-font-scale="large"] input[type="checkbox"],
html[data-font-scale="large"] input[type="radio"] {
    width: 1.35rem;
    height: 1.35rem;
}
html[data-font-scale="xlarge"] input[type="checkbox"],
html[data-font-scale="xlarge"] input[type="radio"] {
    width: 1.55rem;
    height: 1.55rem;
}
html[data-font-scale="large"] .switch input[type="checkbox"],
html[data-font-scale="xlarge"] .switch input[type="checkbox"] {
    width: 0;
    height: 0;
}

/* Scale common inline px font-sizes inside legacy pages */
html[data-font-scale="large"] #header-today-date {
    font-size: 0.95rem !important;
}
html[data-font-scale="xlarge"] #header-today-date {
    font-size: 1.05rem !important;
}

/* === OPF High-Contrast Mode === */
html[data-high-contrast="true"] body {
    color: #000000;
}

/* Darken light-gray secondary/helper text on light backgrounds */
html[data-high-contrast="true"] .text-gray-400,
html[data-high-contrast="true"] .text-gray-500,
html[data-high-contrast="true"] .text-gray-600,
html[data-high-contrast="true"] .setting-desc,
html[data-high-contrast="true"] .history-container,
html[data-high-contrast="true"] #header-today-date {
    color: #111827 !important;
    font-weight: 600 !important;
}

/* Strengthen primary text & key numeric/label content */
html[data-high-contrast="true"] .text-gray-700,
html[data-high-contrast="true"] .text-gray-800,
html[data-high-contrast="true"] .text-gray-900,
html[data-high-contrast="true"] .setting-title,
html[data-high-contrast="true"] .card-title,
html[data-high-contrast="true"] .title,
html[data-high-contrast="true"] .text-17px-bold,
html[data-high-contrast="true"] label,
html[data-high-contrast="true"] th,
html[data-high-contrast="true"] td {
    color: #000000 !important;
}

html[data-high-contrast="true"] .setting-title,
html[data-high-contrast="true"] .card-title,
html[data-high-contrast="true"] th,
html[data-high-contrast="true"] label,
html[data-high-contrast="true"] input:not([type="checkbox"]):not([type="radio"]),
html[data-high-contrast="true"] select,
html[data-high-contrast="true"] textarea {
    font-weight: 700 !important;
}

/* Keep light-background menu buttons (dashboard/mainboard) crisp black with strong border */
html[data-high-contrast="true"] .menu-btn {
    color: #000000 !important;
    border: 2px solid #1f2937;
    font-weight: 800;
}

/* Keep dark-surface text crisp white */
html[data-high-contrast="true"] .sidebar,
html[data-high-contrast="true"] .sidebar *,
html[data-high-contrast="true"] .sidebar .menu-btn,
html[data-high-contrast="true"] .bg-gray-800,
html[data-high-contrast="true"] .bg-gray-900,
html[data-high-contrast="true"] .bg-blue-500,
html[data-high-contrast="true"] .bg-blue-600,
html[data-high-contrast="true"] .bg-indigo-600,
html[data-high-contrast="true"] .bg-purple-500,
html[data-high-contrast="true"] .bg-purple-600,
html[data-high-contrast="true"] .bg-teal-500,
html[data-high-contrast="true"] .bg-teal-600,
html[data-high-contrast="true"] .bg-emerald-500,
html[data-high-contrast="true"] .bg-emerald-600,
html[data-high-contrast="true"] .bg-green-500,
html[data-high-contrast="true"] .bg-green-600,
html[data-high-contrast="true"] .bg-red-500,
html[data-high-contrast="true"] .bg-red-600,
html[data-high-contrast="true"] .bg-red-700,
html[data-high-contrast="true"] .save-btn {
    color: #ffffff !important;
}

/* Preserve yellow/blue accent headings inside dark sidebar */
html[data-high-contrast="true"] .sidebar #panel-title.text-blue-400 {
    color: #93c5fd !important;
}
html[data-high-contrast="true"] .sidebar #panel-title.text-yellow-400 {
    color: #fde047 !important;
}
html[data-high-contrast="true"] .sidebar .menu-btn {
    border: 2px solid #9ca3af;
    letter-spacing: 0.01em;
}
html[data-high-contrast="true"] .sidebar .menu-btn.active {
    background-color: #1d4ed8 !important;
    border-color: #fde047 !important;
}

/* High-contrast borders and focus rings on form controls & cards */
html[data-high-contrast="true"] input:not([type="checkbox"]):not([type="radio"]),
html[data-high-contrast="true"] select,
html[data-high-contrast="true"] textarea {
    color: #000000 !important;
    background-color: #ffffff !important;
    border: 2px solid #1f2937 !important;
}

html[data-high-contrast="true"] input::placeholder,
html[data-high-contrast="true"] textarea::placeholder {
    color: #374151 !important;
    opacity: 1 !important;
    font-weight: 500 !important;
}

html[data-high-contrast="true"] input:focus,
html[data-high-contrast="true"] select:focus,
html[data-high-contrast="true"] textarea:focus,
html[data-high-contrast="true"] button:focus-visible {
    outline: 3px solid #1d4ed8 !important;
    outline-offset: 2px !important;
}

html[data-high-contrast="true"] .settings-card,
html[data-high-contrast="true"] .bg-white {
    border: 1.5px solid #9ca3af;
}

html[data-high-contrast="true"] .setting-row,
html[data-high-contrast="true"] tr {
    border-color: #9ca3af !important;
}

html[data-high-contrast="true"] .text-blue-600,
html[data-high-contrast="true"] .text-blue-500 {
    color: #1d4ed8 !important;
    font-weight: 800 !important;
}

/* === Compact Bottom-Right Floating Font Control (Aa - +) === */
#${FLOATING_BAR_ID} {
    position: fixed;
    right: calc(12px + env(safe-area-inset-right, 0px));
    bottom: calc(12px + env(safe-area-inset-bottom, 0px));
    z-index: 9999;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 6px;
    border-radius: 9999px;
    background: rgba(17, 24, 39, 0.92);
    border: 1.5px solid #4b5563;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    user-select: none;
    -webkit-user-select: none;
    line-height: 1;
}

html[data-font-scale="large"] #${FLOATING_BAR_ID},
html[data-font-scale="xlarge"] #${FLOATING_BAR_ID} {
    border-color: #facc15;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.38);
}

#${FLOATING_BAR_ID} .opf-fb-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 30px;
    padding: 0 4px;
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #f9fafb !important;
    letter-spacing: -0.02em;
    pointer-events: none;
    text-align: center;
}

html[data-font-scale="large"] #${FLOATING_BAR_ID} .opf-fb-icon,
html[data-font-scale="xlarge"] #${FLOATING_BAR_ID} .opf-fb-icon {
    color: #facc15 !important;
}

#${FLOATING_BAR_ID} .opf-fb-btn {
    width: 32px !important;
    height: 32px !important;
    min-width: 32px !important;
    min-height: 32px !important;
    padding: 0 !important;
    margin: 0 !important;
    border-radius: 9999px !important;
    border: 1px solid #6b7280 !important;
    background-color: #374151 !important;
    color: #ffffff !important;
    font-size: 18px !important;
    font-weight: 800 !important;
    line-height: 1 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer;
    transition: background-color 0.15s ease, transform 0.1s ease, opacity 0.15s ease;
}

#${FLOATING_BAR_ID} .opf-fb-btn:hover:not(:disabled) {
    background-color: #4b5563 !important;
}

#${FLOATING_BAR_ID} .opf-fb-btn:active:not(:disabled) {
    transform: scale(0.92);
}

#${FLOATING_BAR_ID} .opf-fb-btn:disabled {
    opacity: 0.35 !important;
    cursor: default !important;
}

@media print {
    #${FLOATING_BAR_ID} {
        display: none !important;
    }
}
`;

    function getScale() {
        try {
            const val = localStorage.getItem(SCALE_KEY);
            return VALID_SCALES.includes(val) ? val : 'normal';
        } catch (e) {
            return 'normal';
        }
    }

    function getHighContrast() {
        try {
            const stored = localStorage.getItem(CONTRAST_KEY);
            if (stored === 'true') return true;
            if (stored === 'false') return false;
            return getScale() !== 'normal';
        } catch (e) {
            return false;
        }
    }

    function ensureStyleElement(doc) {
        if (!doc || !doc.head) return;
        let styleEl = doc.getElementById(STYLE_ID);
        if (!styleEl) {
            styleEl = doc.createElement('style');
            styleEl.id = STYLE_ID;
            styleEl.textContent = SHARED_CSS;
            doc.head.appendChild(styleEl);
        }
    }

    function applyToDocument(doc, scale, highContrast) {
        if (!doc || !doc.documentElement) return;
        const activeScale = VALID_SCALES.includes(scale) ? scale : getScale();
        const activeContrast = typeof highContrast === 'boolean' ? highContrast : getHighContrast();

        ensureStyleElement(doc);
        doc.documentElement.setAttribute('data-font-scale', activeScale);
        doc.documentElement.setAttribute('data-high-contrast', activeContrast ? 'true' : 'false');
    }

    function isHostedInsideOPFParent() {
        try {
            return Boolean(global.parent && global.parent !== global && global.parent.OPFFontScale);
        } catch (e) {
            return false;
        }
    }

    let badgeResetTimer = null;

    function updateFloatingBarUI(scale, flashPct) {
        const bar = document.getElementById(FLOATING_BAR_ID);
        if (!bar) return;
        const activeScale = VALID_SCALES.includes(scale) ? scale : getScale();
        const idx = VALID_SCALES.indexOf(activeScale);
        const iconEl = bar.querySelector('.opf-fb-icon');
        const decBtn = bar.querySelector('[data-action="dec"]');
        const incBtn = bar.querySelector('[data-action="inc"]');

        if (decBtn) decBtn.disabled = idx <= 0;
        if (incBtn) incBtn.disabled = idx >= VALID_SCALES.length - 1;

        bar.title = 'Font Size: ' + SCALE_PCT_LABELS[activeScale];

        if (iconEl) {
            if (flashPct) {
                iconEl.textContent = SCALE_PCT_LABELS[activeScale];
                clearTimeout(badgeResetTimer);
                badgeResetTimer = setTimeout(function () {
                    iconEl.textContent = 'Aa';
                }, 1100);
            } else if (!badgeResetTimer) {
                iconEl.textContent = 'Aa';
            }
        }
    }

    function mountFloatingBar() {
        if (disableFloating || isHostedInsideOPFParent()) return;
        if (!document.body || document.getElementById(FLOATING_BAR_ID)) return;

        const bar = document.createElement('div');
        bar.id = FLOATING_BAR_ID;
        bar.setAttribute('role', 'group');
        bar.setAttribute('aria-label', 'Font size controls');

        const icon = document.createElement('span');
        icon.className = 'opf-fb-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = 'Aa';

        const decBtn = document.createElement('button');
        decBtn.type = 'button';
        decBtn.className = 'opf-fb-btn';
        decBtn.setAttribute('data-action', 'dec');
        decBtn.setAttribute('aria-label', 'Decrease font size');
        decBtn.textContent = '−';
        decBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            stepDown();
            updateFloatingBarUI(getScale(), true);
        });

        const incBtn = document.createElement('button');
        incBtn.type = 'button';
        incBtn.className = 'opf-fb-btn';
        incBtn.setAttribute('data-action', 'inc');
        incBtn.setAttribute('aria-label', 'Increase font size');
        incBtn.textContent = '+';
        incBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            stepUp();
            updateFloatingBarUI(getScale(), true);
        });

        bar.appendChild(icon);
        bar.appendChild(decBtn);
        bar.appendChild(incBtn);
        document.body.appendChild(bar);
        updateFloatingBarUI(getScale(), false);
    }

    const trackedIframes = new Set();

    function syncAll() {
        const scale = getScale();
        const highContrast = getHighContrast();

        applyToDocument(document, scale, highContrast);
        updateFloatingBarUI(scale, false);

        // Propagate into any attached same-origin iframes (e.g., worker_dashboard)
        trackedIframes.forEach(function (iframe) {
            try {
                if (iframe && iframe.contentDocument) {
                    applyToDocument(iframe.contentDocument, scale, highContrast);
                    if (iframe.contentWindow && iframe.contentWindow.OPFFontScale) {
                        iframe.contentWindow.OPFFontScale._receiveSync(scale, highContrast);
                    }
                }
            } catch (e) {
                // Ignore cross-origin iframes
            }
        });

        // If inside a same-origin parent with OPFFontScale, notify it immediately
        try {
            if (isHostedInsideOPFParent()) {
                global.parent.OPFFontScale._receiveSync(scale, highContrast);
            }
        } catch (e) {}

        // Dispatch local event for page-specific UI controls (e.g., setting.html)
        try {
            global.dispatchEvent(new CustomEvent('opf-font-scale-change', {
                detail: { scale: scale, highContrast: highContrast }
            }));
        } catch (e) {}
    }

    function _receiveSync(scale, highContrast) {
        applyToDocument(document, scale, highContrast);
        updateFloatingBarUI(scale, false);
        try {
            global.dispatchEvent(new CustomEvent('opf-font-scale-change', {
                detail: { scale: scale, highContrast: highContrast }
            }));
        } catch (e) {}
    }

    function setScale(scale) {
        if (!VALID_SCALES.includes(scale)) return;
        try {
            localStorage.setItem(SCALE_KEY, scale);
            // High-contrast auto-applies on 120% (large) and 140% (xlarge), off on 100% (normal)
            localStorage.setItem(CONTRAST_KEY, scale !== 'normal' ? 'true' : 'false');
        } catch (e) {}
        syncAll();
    }

    function stepUp() {
        const idx = VALID_SCALES.indexOf(getScale());
        const nextIdx = Math.min(VALID_SCALES.length - 1, idx + 1);
        setScale(VALID_SCALES[nextIdx]);
    }

    function stepDown() {
        const idx = VALID_SCALES.indexOf(getScale());
        const prevIdx = Math.max(0, idx - 1);
        setScale(VALID_SCALES[prevIdx]);
    }

    function setHighContrast(enabled) {
        try {
            localStorage.setItem(CONTRAST_KEY, enabled ? 'true' : 'false');
        } catch (e) {}
        syncAll();
    }

    function attachIframe(iframeEl) {
        if (!iframeEl) return;
        trackedIframes.add(iframeEl);

        const applyFrame = function () {
            try {
                if (iframeEl.contentDocument) {
                    applyToDocument(iframeEl.contentDocument, getScale(), getHighContrast());
                }
            } catch (e) {}
        };

        iframeEl.addEventListener('load', applyFrame);
        applyFrame();
    }

    // Apply immediately on script load to avoid font flash
    applyToDocument(document, getScale(), getHighContrast());

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            mountFloatingBar();
            syncAll();
        });
    } else {
        mountFloatingBar();
    }

    // Sync across tabs/windows when changed from another page
    global.addEventListener('storage', function (e) {
        if (e.key === SCALE_KEY || e.key === CONTRAST_KEY) {
            syncAll();
        }
    });

    global.OPFFontScale = {
        getScale: getScale,
        setScale: setScale,
        stepUp: stepUp,
        stepDown: stepDown,
        getHighContrast: getHighContrast,
        setHighContrast: setHighContrast,
        applyToDocument: applyToDocument,
        attachIframe: attachIframe,
        syncAll: syncAll,
        _receiveSync: _receiveSync
    };
})(window);
