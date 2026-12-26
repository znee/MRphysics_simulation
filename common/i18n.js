/**
 * English / Korean text. The pages are written in English; ko.js files hold the Korean.
 *
 *   say('Recorded')                     looks up "Recorded"
 *   say`Tone of ${f} Hz`                looks up "Tone of {0} Hz" and fills in the value
 *   I18N.page(element)                  translates the text already in the HTML
 *   I18N.add({ English: 한국어 }, [...])   used by the ko.js files; the list holds texts that
 *                                       stay in English on purpose
 *
 * Text without a Korean entry is shown in English and listed in I18N.missing, so after
 * changing an English sentence look there for the key that needs a new translation.
 *
 * Language: ?lang=ko or ?lang=en, else the language of this tab, else the last choice, else
 * the browser language. Links to the other pages carry the language of the page they are on.
 * Load this in <head>, the ko.js files at the end of <body> before any other script.
 */
const I18N = (() => {
    const known = v => v === 'ko' || v === 'en' ? v : null;
    // The tab first: with a Korean and an English tab open, each one keeps its language
    const places = [() => sessionStorage, () => localStorage];
    const store = {
        get() {
            for (const place of places) {
                try { const v = known(place().getItem('lang')); if (v) return v; } catch { /* blocked */ }
            }
            return null;
        },
        set(v) {
            let done = false;
            for (const place of places) {
                try { place().setItem('lang', v); done = true; } catch { /* blocked */ }
            }
            return done;
        }
    };
    const asked = known(new URLSearchParams(location.search).get('lang'));
    if (asked && store.set(asked)) {
        // Stored: take it out of the address, or the Back button would bring this language back
        const url = new URL(location.href);
        url.searchParams.delete('lang');
        try { history.replaceState(history.state, '', url); } catch { /* the address stays as it is */ }
    }
    const lang = asked || store.get() || (/^ko/i.test(navigator.language || '') ? 'ko' : 'en');
    const korean = lang === 'ko';
    const dict = new Map(), missing = new Set();

    const squash = s => s.replace(/\s+/g, ' ').trim();
    /** Units, symbols and numbers need no translation */
    const hasWords = s => /[a-z]{3}|[A-Z][a-z]{2}/.test(s.replace(/<[^>]*>|&\w+;|\{\d+\}|\\\(.*?\\\)/gs, ' ')) && !/[가-힣]/.test(s);

    function find(text) {
        const direct = dict.get(text);
        if (direct !== undefined) return direct;
        const key = squash(text), hit = dict.get(key);
        if (hit === undefined) {
            if (hasWords(key) && !filled.has(text)) missing.add(key);
            return text;
        }
        // Keep the spaces around a fragment
        const out = /^\s*/.exec(text)[0] + hit + /\s*$/.exec(text)[0];
        dict.set(text, out);
        return out;
    }

    /** No line break between a number and its unit ("5 mm"), nor in "b = 0" */
    const bind = s => s.replace(/([\d}⁰¹²³⁴-⁹]) (?=(?:ms|mm|cm|µm|mT|ml|mM|Hz|kHz|ppm|min|°C|T|s|g)(?![A-Za-z]))/g, '$1\u00a0').replace(/\bb = (?=[\d{])/g, 'b\u00a0=\u00a0');
    /** Nor between a term, value or bracket and its Korean ending ("90°에서"), nor inside "k-space", "T1-weighted" and "Part 1" */
    const glue = s => bind(s).replace(/([°*)%}"])((?:<\/\w+>)*)(?=[가-힣])/g, '$1$2\u2060').replace(/k-(?=space)|T[12]\*?-(?=weighted)/gi, '$&\u2060').replace(/Part (?=\d)/g, 'Part\u00a0');

    const templates = new WeakMap(), filled = new Set();   // filled: results that may pass through say() again
    function say(text, ...values) {
        if (Array.isArray(text)) {                // tagged template
            let pattern = templates.get(text);
            if (pattern === undefined) {
                pattern = text.reduce((out, part, i) => `${out}{${i - 1}}${part}`);
                if (korean) pattern = find(pattern);
                templates.set(text, pattern);
            }
            const out = pattern.replace(/\{(\d+)\}/g, (_, i) => values[i]);
            if (korean) { if (filled.size > 500) filled.clear(); filled.add(out); }
            return out;
        }
        return korean && typeof text === 'string' && text ? find(text) : text;
    }

    // ---------- Text in the HTML ----------

    const INLINE = new Set(['A', 'B', 'BR', 'CODE', 'EM', 'I', 'SMALL', 'SPAN', 'STRONG', 'SUB', 'SUP', 'U']);
    const SKIP = new Set(['SCRIPT', 'STYLE', 'CANVAS', 'svg', 'NOSCRIPT']);

    /** Translate run by run: the text of a paragraph, label or button is one entry, inline tags included */
    function page(root = document.body) {
        if (!korean) return;
        const visit = el => {
            if (el.hasAttribute('data-no-translate')) return;
            for (const name of ['aria-label', 'title', 'placeholder']) {
                if (el.hasAttribute(name)) el.setAttribute(name, find(el.getAttribute(name)));
            }
            if (SKIP.has(el.tagName)) return;
            let run = [];
            const flush = () => {
                const nodes = run;
                run = [];
                if (!nodes.some(n => n.nodeType === 3 && n.nodeValue.trim())) {
                    nodes.forEach(n => { if (n.nodeType === 1) visit(n); });
                    return;
                }
                const box = document.createElement('span');
                nodes[0].before(box);
                box.append(...nodes);
                const html = box.innerHTML, out = find(html);
                if (out !== html) box.innerHTML = out;
                box.replaceWith(...box.childNodes);
            };
            const inline = n => INLINE.has(n.tagName) && [...n.children].every(inline);
            [...el.childNodes].forEach(n => {
                if (n.nodeType === 3 || (n.nodeType === 1 && inline(n))) run.push(n);
                else { flush(); if (n.nodeType === 1) visit(n); }
            });
            flush();
        };
        visit(root);
        document.title = find(document.title);
        document.documentElement.classList.remove('translating');
    }

    // ---------- Switch ----------

    function setLanguage(next) {
        const url = new URL(location.href);
        url.searchParams.delete('lang');
        if (!store.set(next)) url.searchParams.set('lang', next);
        if (url.href === location.href) location.reload(); else location.replace(url.href);
    }

    /** A button that names the other language in that language */
    function switchButton() {
        const b = document.createElement('button');
        const other = korean ? 'en' : 'ko';
        b.type = 'button';
        b.className = 'lang-switch';
        b.lang = other;
        b.textContent = korean ? 'English' : '한국어';
        b.addEventListener('click', () => setLanguage(other));
        return b;
    }

    // Back to a page the browser kept in memory: it may still show the other language
    addEventListener('pageshow', e => {
        const now = store.get();
        if (e.persisted && now && now !== lang) location.reload();
    });
    // Links to the other pages name the language: the next page must not depend on storage, which
    // a new tab, another tab or an in-app browser may not share with this one
    const carry = e => {
        const a = e.target.closest && e.target.closest('a[href]');
        if (!a || a.protocol !== location.protocol || a.host !== location.host) return;
        if (a.getAttribute('href').startsWith('#') || !/(\/|\.html)$/.test(a.pathname)) return;
        const url = new URL(a.href);
        url.searchParams.set('lang', lang);
        a.href = url.href;
    };
    ['pointerdown', 'focusin', 'click'].forEach(type => document.addEventListener(type, carry, true));

    document.documentElement.lang = lang;
    if (korean) {
        // Hide the English text until page() has run; it appears anyway after a second
        document.documentElement.classList.add('translating');
        const style = document.createElement('style');
        style.textContent = `
            html[lang="ko"] body { word-break: keep-all; overflow-wrap: break-word; }
            html.translating body { opacity: 0; animation: i18n-show 0s 1s forwards; }
            @keyframes i18n-show { to { opacity: 1; } }`;
        document.head.appendChild(style);
    }

    return {
        lang, missing, say, page, switchButton, bind,
        add(entries, keep = []) {
            if (!korean) return;
            Object.entries(entries).forEach(([k, v]) => dict.set(squash(k), glue(v)));
            keep.forEach(k => dict.set(squash(k), k));
        }
    };
})();
const say = I18N.say;
