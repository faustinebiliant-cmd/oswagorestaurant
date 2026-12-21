// Oswago Restaurant - Tests: checks the site's quality rules and the form checks (run: node tests/run-all.js)
// No install needed: plain Node. Each check prints PASS or FAIL; the run ends with exit code 1 if anything failed.

'use strict';
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const ROOT = path.join(__dirname, '..');
const PAGES = ['index.html', 'menu.html', 'contact.html', 'reservation.html', '404.html'];
const FORM_PAGES = ['contact.html', 'reservation.html'];
const MAX_IMAGE_KB = 250;
const REAL_PHONE = 'tel:+255750825721';
const SKIP_DIRS = new Set(['.git', '.firebase', 'node_modules']);
const NO_BANNER = new Set(['google3fc00756c9a6fdf8.html', 'firebase.json', 'site.webmanifest', '.firebaserc', '.gitignore']);
const TEXT_EXT = new Set(['.html', '.css', '.js', '.svg', '.txt', '.xml', '.md', '.json', '.webmanifest']);
const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}\u{FE0F}]/u;

let failed = 0;
function check(name, fn) {
    try {
        fn();
        console.log('PASS  ' + name);
    } catch (err) {
        failed += 1;
        console.log('FAIL  ' + name + '\n      ' + err.message.split('\n').join('\n      '));
    }
}

function walk(dir) {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap(function (entry) {
        if (SKIP_DIRS.has(entry.name)) return [];
        const full = path.join(dir, entry.name);
        return entry.isDirectory() ? walk(full) : [full];
    });
}
const rel = (file) => path.relative(ROOT, file).split(path.sep).join('/');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const allFiles = walk(ROOT).map(rel);
const textFiles = allFiles.filter((f) => TEXT_EXT.has(path.extname(f)));
const problems = (list) => { if (list.length) throw new Error(list.join('\n')); };

// ---------- files ----------

check('every file starts with an "Oswago Restaurant - <area>: <what>" banner', function () {
    problems(textFiles.filter(function (f) {
        if (NO_BANNER.has(path.basename(f))) return false;
        const top = read(f).split('\n').slice(0, 4).join('\n');
        return !/Oswago Restaurant - [A-Z][^:\n]*: \S/.test(top);
    }));
});

check('no emojis in pages, styles, scripts or icons', function () {
    problems(textFiles.filter((f) => !f.endsWith('.md') && EMOJI.test(read(f))));
});

check('no personal email, no email links, no made-up phone numbers', function () {
    // only the files that go on the web (the guides and tests stay off it, see firebase.json)
    problems(textFiles.filter((f) => !f.startsWith('tests/') && !f.endsWith('.md')).flatMap(function (f) {
        const text = read(f);
        const found = [];
        if (/@gmail\.com/i.test(text)) found.push(f + ': a Gmail address');
        if (/mailto:/i.test(text)) found.push(f + ': an email link');
        if (/123[ -]?456[ -]?789|987[ -]?654[ -]?321/.test(text)) found.push(f + ': a made-up phone number');
        return found;
    }));
});

check('images are ' + MAX_IMAGE_KB + ' KB or smaller', function () {
    problems(allFiles.filter((f) => /\.(jpe?g|png|webp|gif|ico)$/i.test(f))
        .map((f) => [f, fs.statSync(path.join(ROOT, f)).size / 1024])
        .filter(([, kb]) => kb > MAX_IMAGE_KB)
        .map(([f, kb]) => f + ': ' + Math.round(kb) + ' KB'));
});

check('no unused leftovers (old script, animations, social links)', function () {
    problems(['script.js'].filter((f) => allFiles.includes(f)).map((f) => f + ' still exists')
        .concat(textFiles.filter((f) => !f.startsWith('tests/') && !f.endsWith('.md'))
            .filter((f) => /script\.js"|fade-up|data-delay|social-connect|footer-social|social-icons/.test(read(f)))
            .map((f) => f + ': old code still referenced')));
});

check('no console.log left in scripts', function () {
    problems(allFiles.filter((f) => f.startsWith('js/') && /console\.log/.test(read(f))));
});

check('style.css braces are balanced', function () {
    const css = read('style.css').replace(/\/\*[\s\S]*?\*\//g, '');
    let depth = 0;
    for (const ch of css) {
        if (ch === '{') depth += 1;
        if (ch === '}') depth -= 1;
        if (depth < 0) throw new Error('a "}" closes nothing');
    }
    assert.strictEqual(depth, 0, depth + ' "{" never closed');
});

check('site.webmanifest is valid and its icons exist', function () {
    const manifest = JSON.parse(read('site.webmanifest'));
    problems(manifest.icons.map((i) => i.src).filter((src) => !allFiles.includes(src)));
});

// ---------- pages ----------

check('every link, picture and script on the pages points to a file that exists', function () {
    problems(PAGES.flatMap(function (page) {
        const refs = [...read(page).matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
        return refs
            .filter((r) => !/^(https?:|tel:|#|data:)/.test(r) && r !== '/')
            .map((r) => r.split('#')[0].replace(/^\//, ''))
            .filter((r) => !allFiles.includes(r))
            .map((r) => page + ': ' + r);
    }));
});

check('every page has a language, a title, one main heading, and pictures with a description', function () {
    problems(PAGES.flatMap(function (page) {
        const html = read(page);
        const found = [];
        if (!/<html lang="en">/.test(html)) found.push(page + ': no lang');
        if (!/<title>[^<]+<\/title>/.test(html)) found.push(page + ': no title');
        if ((html.match(/<h1[\s>]/g) || []).length !== 1) found.push(page + ': not exactly one h1');
        const imgs = html.match(/<img\b[^>]*>/g) || [];
        imgs.filter((img) => !/alt="[^"]+"/.test(img)).forEach(() => found.push(page + ': a picture without alt'));
        return found;
    }));
});

check('every page shows the real phone number', function () {
    problems(PAGES.filter((page) => !read(page).includes(REAL_PHONE)));
});

check('only the form pages load EmailJS and js/forms.js, in that order; js/site.js is on the other pages', function () {
    problems(PAGES.flatMap(function (page) {
        const html = read(page);
        const emailjs = html.indexOf('@emailjs/browser');
        const forms = html.indexOf('src="js/forms.js"');
        const site = html.indexOf('src="js/site.js"');
        const found = [];
        if (FORM_PAGES.includes(page)) {
            if (emailjs < 0 || forms < 0) found.push(page + ': EmailJS or js/forms.js missing');
            else if (emailjs > forms) found.push(page + ': EmailJS must load before js/forms.js');
        } else if (emailjs >= 0 || forms >= 0) {
            found.push(page + ': loads form scripts but has no form');
        }
        if (page !== '404.html' && site < 0) found.push(page + ': js/site.js missing');
        return found;
    }));
});

check('form pages: phone required, hidden spam box present, guests limited', function () {
    problems(FORM_PAGES.flatMap(function (page) {
        const html = read(page);
        const found = [];
        const tel = html.match(/<input[^>]*type="tel"[^>]*>/);
        if (!tel || !/\srequired[\s/>]/.test(tel[0])) found.push(page + ': phone box not required');
        if (!/name="website"/.test(html)) found.push(page + ': no hidden spam box');
        if (/name="people"/.test(html) && !/max="100"/.test(html)) found.push(page + ': guests not limited to 100');
        return found;
    }));
});

// ---------- the form checks (js/forms.js) ----------

const forms = require(path.join(ROOT, 'js', 'forms.js'));

check('phone check accepts Tanzanian mobiles in any common writing', function () {
    ['0750825721', '0750 825 721', '+255 750 825 721', '255750825721', '0612345678', '0712-345-678']
        .forEach((n) => assert.ok(forms.isTzMobile(n), n + ' should pass'));
});

check('phone check refuses wrong numbers', function () {
    ['', '075082572', '07508257211', '0550825721', '1234567890', '+254712345678', '0222123456', 'abcdefghij']
        .forEach((n) => assert.ok(!forms.isTzMobile(n), n + ' should fail'));
});

check('email check', function () {
    ['name@example.com', 'a.b@mail.co.tz'].forEach((e) => assert.ok(forms.isEmail(e), e));
    ['', 'name', 'name@', 'name@site', 'a b@c.com'].forEach((e) => assert.ok(!forms.isEmail(e), e));
});

check('booking date must not have passed', function () {
    const now = new Date('2026-12-21T12:00');
    assert.ok(forms.isFutureDateTime('2026-12-21T19:30', now));
    assert.ok(!forms.isFutureDateTime('2026-12-21T11:00', now));
    assert.ok(!forms.isFutureDateTime('', now));
});

check('guests must be a whole number from 1 to ' + forms.MAX_PEOPLE, function () {
    ['1', '4', String(forms.MAX_PEOPLE)].forEach((n) => assert.ok(forms.isGuestCount(n), n));
    ['0', '-2', '2.5', String(forms.MAX_PEOPLE + 1), 'abc', ''].forEach((n) => assert.ok(!forms.isGuestCount(n), n));
});

check('fieldProblem gives the right message for each kind of box', function () {
    const now = new Date('2026-12-21T12:00');
    const box = (type, value, extra) => Object.assign({ type: type, value: value, required: true, name: '' }, extra);
    assert.strictEqual(forms.fieldProblem(box('text', '  '), now), forms.TEXT.required);
    assert.strictEqual(forms.fieldProblem(box('text', '', { required: false }), now), '');
    assert.strictEqual(forms.fieldProblem(box('tel', '12345'), now), forms.TEXT.phone);
    assert.strictEqual(forms.fieldProblem(box('tel', '0750825721'), now), '');
    assert.strictEqual(forms.fieldProblem(box('email', 'x@'), now), forms.TEXT.email);
    assert.strictEqual(forms.fieldProblem(box('datetime-local', '2026-01-01T10:00'), now), forms.TEXT.datetime);
    assert.strictEqual(forms.fieldProblem(box('number', '500', { name: 'people' }), now), forms.TEXT.people);
});

console.log(failed ? '\n' + failed + ' check(s) FAILED' : '\nAll checks passed');
process.exit(failed ? 1 : 0);
