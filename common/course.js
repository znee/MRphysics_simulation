/**
 * Course navigation shared by every page: the six Parts in learning order,
 * the lessons inside the current Part, and a link to the next lesson.
 * Add <script src="../common/course.js"></script> at the end of <body>, after the ko.js
 * files: the text of the page is translated here, before the page script reads it.
 */
const COURSE = [
    { n: 1, title: 'Signal', lessons: [['part1/index.html', 'NMR signal']] },
    {
        n: 2, title: 'Contrast', lessons: [
            ['part2/index.html', 'Tissue contrast'], ['part2/inversion.html', 'Inversion recovery'], ['part2/agent.html', 'Contrast agents'],
            ['part2/diffusion.html', 'Diffusion'], ['part2/flow.html', 'Flow']
        ],
        // Kept in the repository but not on the site: no link leads there, and _config.yml leaves the files out
        drafts: [['part2/perfusion.html', 'Perfusion']]
    },
    { n: 3, title: 'Encoding', lessons: [['part3/fourier.html', 'Fourier transform'], ['part3/index.html', 'Gradient encoding']] },
    { n: 4, title: 'k-Space', lessons: [['part4/geometry.html', 'k-space geometry'], ['part4/index.html', 'Image quality & artifacts']] },
    { n: 5, title: 'Susceptibility', lessons: [['part5/index.html', 'Field maps & QSM']] },
    { n: 6, title: 'Spectroscopy', lessons: [['part6/index.html', 'MR spectroscopy']] }
];

I18N.page();

(function renderCourseBar() {
    const parts = location.pathname.split('/');
    const file = parts.pop() || 'index.html';
    const here = `${parts.pop()}/${file}`;
    COURSE.forEach(p => p.lessons.push(...(p.drafts || []).filter(([href]) => href === here)));     // a draft opened from disk gets its navigation too
    const all = COURSE.flatMap(p => p.lessons.map(l => ({ part: p, href: l[0], title: l[1] })));
    const index = all.findIndex(l => l.href === here);
    if (index < 0) return;
    const current = all[index], next = all[index + 1];

    const bar = document.createElement('nav');
    bar.className = 'course-bar';
    bar.setAttribute('aria-label', say('Course'));
    const link = (href, html, cls = '', isCurrent = false) =>
        `<a href="../${href}" class="${cls}"${isCurrent ? ' aria-current="page"' : ''}>${html}</a>`;
    bar.innerHTML =
        link('index.html', say('Home'), 'course-home') +
        `<div class="course-parts">${COURSE.map(p =>
            link(p.lessons[0][0], `<b>${p.n}</b><span>${say(p.title)}</span>`, p === current.part ? 'active' : '', p === current.part)).join('')}</div>` +
        (next ? link(next.href, say`Next lesson: ${say(next.title)} →`, 'course-next') : link('index.html', say('Finish: back to overview'), 'course-next'));
    bar.appendChild(I18N.switchButton());

    const app = document.querySelector('.app, .app-container, .container') || document.body;
    app.prepend(bar);

    // Lessons inside this Part (only when there is more than one)
    if (current.part.lessons.length > 1) {
        const tabs = document.createElement('nav');
        tabs.className = `lesson-tabs${current.part.lessons.length > 3 ? ' many' : ''}`;
        tabs.setAttribute('aria-label', say`Lessons in Part ${current.part.n}`);
        tabs.innerHTML = current.part.lessons.map(([href, title], i) =>
            link(href, `<b>${current.part.n}.${i + 1}</b> <span>${say(title)}</span>`, href === here ? 'active' : '', href === here)).join('');
        [...tabs.children].forEach((a, i) => { a.title = say(current.part.lessons[i][1]); });      // small screens show only the number
        const header = document.querySelector('.main-header, header') || app;
        header.classList.toggle('many-lessons', current.part.lessons.length > 3);
        header.appendChild(tabs);
    }
})();
