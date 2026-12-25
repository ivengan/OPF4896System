/**
 * OPF4896 Shared Font Magnification & High-Contrast Accessibility Helper
 *
 * Per-device preference stored in localStorage:
 *   - opf_font_scale: 'normal' (100%) | 'large' (120%) | 'xlarge' (140%)
 *   - opf_high_contrast: 'true' | 'false'
 *
 * Automatically applies to the current document and can propagate into
 * same-origin iframes (such as worker_dashboard.html's #content-frame).
 */
(function (global) {
    'use strict';

    const SCALE_KEY = 'opf_font_scale';
    const CONTRAST_KEY = 'opf_high_contrast';
    const STYLE_ID = 'opf-font-scale-style';
    const VALID_SCALES = ['normal', 'large', 'xlarge'];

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

html[data-font-scale="large"] button:not(.opf-fs-btn):not([data-fs-compact]),
html[data-font-scale="large"] input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]),
html[data-font-scale="large"] select,
html[data-font-scale="large"] textarea {
    min-height: 48px;
}

html[data-font-scale="xlarge"] button:not(.opf-fs-btn):not([data-fs-compact]),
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

/* Scale common inline px font-sizes inside legacy worker pages */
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

/* Keep dark-surface text crisp white */
html[data-high-contrast="true"] .sidebar,
html[data-high-contrast="true"] .sidebar *,
html[data-high-contrast="true"] .bg-gray-800,
html[data-high-contrast="true"] .bg-gray-900,
html[data-high-contrast="true"] .bg-blue-500,
html[data-high-contrast="true"] .bg-blue-600,
html[data-high-contrast="true"] .bg-indigo-600,
html[data-high-contrast="true"] .bg-green-500,
html[data-high-contrast="true"] .bg-green-600,
html[data-high-contrast="true"] .bg-red-500,
html[data-high-contrast="true"] .bg-red-600,
html[data-high-contrast="true"] .bg-red-700,
html[data-high-contrast="true"] .save-btn,
html[data-high-contrast="true"] .menu-btn {
    color: #ffffff !important;
}

/* Preserve yellow/blue accent headings inside dark sidebar */
html[data-high-contrast="true"] .sidebar #panel-title.text-blue-400 {
    color: #93c5fd !important;
}
html[data-high-contrast="true"] .sidebar #panel-title.text-yellow-400 {
    color: #fde047 !important;
}
html[data-high-contrast="true"] .sidebar .opf-fs-btn.active,
html[data-high-contrast="true"] .sidebar .opf-fs-btn.active *,
html[data-high-contrast="true"] .sidebar .hc-badge {
    color: #111827 !important;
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

html[data-high-contrast="true"] .menu-btn {
    border: 2px solid #9ca3af;
    letter-spacing: 0.01em;
}
html[data-high-contrast="true"] .menu-btn.active {
    background-color: #1d4ed8 !important;
    border-color: #fde047 !important;
}

html[data-high-contrast="true"] .text-blue-600,
html[data-high-contrast="true"] .text-blue-500 {
    color: #1d4ed8 !important;
    font-weight: 800 !important;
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
            // Default: automatically enabled for large / xlarge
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

    const trackedIframes = new Set();

    function syncAll() {
        const scale = getScale();
        const highContrast = getHighContrast();

        applyToDocument(document, scale, highContrast);

        // Propagate into any attached same-origin iframes (e.g., worker_dashboard)
        trackedIframes.forEach(function (iframe) {
            try {
                if (iframe && iframe.contentDocument) {
                    applyToDocument(iframe.contentDocument, scale, highContrast);
                }
            } catch (e) {
                // Ignore cross-origin iframes
            }
        });

        // If we are inside a same-origin parent (e.g. setting.html inside worker_dashboard iframe),
        // notify the parent so the sidebar updates immediately too.
        try {
            if (global.parent && global.parent !== global && global.parent.OPFFontScale) {
                global.parent.OPFFontScale._receiveSync(scale, highContrast);
            }
        } catch (e) {
            // Ignore cross-origin parent
        }

        // Dispatch local event for UI controls to update active button states
        try {
            global.dispatchEvent(new CustomEvent('opf-font-scale-change', {
                detail: { scale: scale, highContrast: highContrast }
            }));
        } catch (e) {}
    }

    function _receiveSync(scale, highContrast) {
        applyToDocument(document, scale, highContrast);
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
            // Auto-enable high contrast when switching to large/xlarge,
            // and turn off when returning to standard 100%
            localStorage.setItem(CONTRAST_KEY, scale !== 'normal' ? 'true' : 'false');
        } catch (e) {}
        syncAll();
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

    // Ensure style is injected once DOM is ready (in case script loaded before <head> was parsed)
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            syncAll();
        });
    }

    // Sync across tabs/windows when changed from another page (e.g., setting.html)
    global.addEventListener('storage', function (e) {
        if (e.key === SCALE_KEY || e.key === CONTRAST_KEY) {
            syncAll();
        }
    });

    global.OPFFontScale = {
        getScale: getScale,
        setScale: setScale,
        getHighContrast: getHighContrast,
        setHighContrast: setHighContrast,
        applyToDocument: applyToDocument,
        attachIframe: attachIframe,
        syncAll: syncAll,
        _receiveSync: _receiveSync
    };
})(window);
