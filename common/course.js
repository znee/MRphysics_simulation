/**
 * Course navigation shared by every page: the six Parts in learning order,
 * the lessons inside the current Part, and a link to the next lesson.
 * Add <script src="../common/course.js"></script> at the end of <body>.
 */
const COURSE = [
    { n: 1, title: 'Signal', lessons: [['part1/index.html', 'NMR signal']] },
    { n: 2, title: 'Contrast', lessons: [['part2/index.html', 'Tissue contrast']] },
    { n: 3, title: 'Encoding', lessons: [['part3/fourier.html', 'Fourier transform'], ['part3/index.html', 'Gradient encoding']] },
    { n: 4, title: 'k-Space', lessons: [['part4/geometry.html', 'k-space geometry'], ['part4/index.html', 'Image quality & artifacts']] },
    { n: 5, title: 'Susceptibility', lessons: [['part5/index.html', 'Field maps & QSM']] },
    { n: 6, title: 'Spectroscopy', lessons: [['part6/index.html', 'MR spectroscopy']] }
];

(function renderCourseBar() {
    const parts = location.pathname.split('/');
    const file = parts.pop() || 'index.html';
    const here = `${parts.pop()}/${file}`;
    const all = COURSE.flatMap(p => p.lessons.map(l => ({ part: p, href: l[0], title: l[1] })));
    const index = all.findIndex(l => l.href === here);
    if (index < 0) return;
    const current = all[index], next = all[index + 1];

    const bar = document.createElement('nav');
    bar.className = 'course-bar';
    bar.setAttribute('aria-label', 'Course');
    const link = (href, html, cls = '', isCurrent = false) =>
        `<a href="../${href}" class="${cls}"${isCurrent ? ' aria-current="page"' : ''}>${html}</a>`;
    bar.innerHTML =
        link('index.html', 'Home', 'course-home') +
        `<div class="course-parts">${COURSE.map(p =>
            link(p.lessons[0][0], `<b>${p.n}</b><span>${p.title}</span>`, p === current.part ? 'active' : '', p === current.part)).join('')}</div>` +
        (next ? link(next.href, `Next lesson: ${next.title} →`, 'course-next') : link('index.html', 'Finish: back to overview', 'course-next'));

    const app = document.querySelector('.app, .app-container, .container') || document.body;
    app.prepend(bar);
    document.querySelectorAll('.back-link').forEach(a => a.remove());

    // Lessons inside this Part (only when there is more than one)
    if (current.part.lessons.length > 1) {
        const tabs = document.createElement('nav');
        tabs.className = 'lesson-tabs';
        tabs.setAttribute('aria-label', `Lessons in Part ${current.part.n}`);
        tabs.innerHTML = current.part.lessons.map(([href, title], i) =>
            link(href, `${current.part.n}.${i + 1} ${title}`, href === here ? 'active' : '', href === here)).join('');
        (document.querySelector('.main-header, header') || app).appendChild(tabs);
    }
})();
