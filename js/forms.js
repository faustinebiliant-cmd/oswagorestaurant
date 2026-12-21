// ============================================================
// Oswago Restaurant - Forms: checks and sends the Contact and Reservation forms by EmailJS
// ============================================================
// One set of rules for both forms (checked when a field is left, and again on Send). The emails are sent by
// EmailJS (outside service, free 200 a month) straight from the visitor's browser: the keys below are PUBLIC keys,
// made to be in a web page. In the EmailJS dashboard, allow only the website's address so nobody else can use them.
// A hidden "website" box catches spam robots: people never see it, robots fill it, and then nothing is sent.
// tests/run-all.js loads this file in Node to test the rules (the bottom lines export them).

(function () {
    'use strict';

    var EMAILJS = {
        publicKey: 'iPkzWBLhJXQuf-8t1',
        serviceId: 'service_l7uj54u',
        templates: { contactForm: 'template_dayzjbs', reservationForm: 'template_f0hqkj4' }
    };
    var MAX_PEOPLE = 100;          // the most guests one online booking may ask for
    var BUTTON_RESET_MS = 4000;    // how long "Could not send" stays on the button

    var TEXT = {
        required: 'Please fill in this field.',
        email: 'Please type an email address like name@example.com.',
        phone: 'Please type a Tanzanian mobile number, for example 0750 825 721.',
        datetime: 'Please choose a date and time that has not passed.',
        people: 'Please type a number of guests from 1 to ' + MAX_PEOPLE + '.',
        fixFields: 'Please correct the fields marked in red.',
        sending: 'Sending...',
        failed: 'Could not send. Please try again or call us.',
        unavailable: 'Sending is not available right now. Please call us.',
        sent: {
            contactForm: 'Thank you. Your message has been sent. We will reply soon.',
            reservationForm: 'Thank you. Your booking request has been sent. We will call you to confirm.'
        }
    };

    // ---------- the rules (no page needed, so the tests can use them) ----------

    // Tanzanian mobile number: 07xx / 06xx (10 digits) or 2557xx / 2556xx (12 digits); spaces, dashes and + are ignored
    function isTzMobile(value) {
        var digits = String(value).replace(/\D/g, '');
        return /^0[67]\d{8}$/.test(digits) || /^255[67]\d{8}$/.test(digits);
    }
    function isEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim());
    }
    // "datetime-local" value (2026-12-24T19:30) not before now
    function isFutureDateTime(value, now) {
        var chosen = new Date(value);
        return !isNaN(chosen.getTime()) && chosen.getTime() >= (now || new Date()).getTime();
    }
    function isGuestCount(value) {
        var text = String(value).trim();
        return /^\d+$/.test(text) && Number(text) >= 1 && Number(text) <= MAX_PEOPLE;
    }

    // The problem with one field, or '' when it is fine
    function fieldProblem(field, now) {
        var value = field.value.trim();
        if (value === '') return field.required ? TEXT.required : '';
        if (field.type === 'email' && !isEmail(value)) return TEXT.email;
        if (field.type === 'tel' && !isTzMobile(value)) return TEXT.phone;
        if (field.type === 'datetime-local' && !isFutureDateTime(value, now)) return TEXT.datetime;
        if (field.name === 'people' && !isGuestCount(value)) return TEXT.people;
        return '';
    }

    // ---------- the page ----------

    function showProblem(field, problem) {
        var note = field.parentElement.querySelector('.error-message');
        field.classList.toggle('error', problem !== '');
        field.setAttribute('aria-invalid', problem !== '' ? 'true' : 'false');
        if (problem === '') {
            if (note) note.remove();
            return;
        }
        if (!note) {
            note = document.createElement('div');
            note.className = 'error-message';
            note.setAttribute('role', 'alert');
            field.parentElement.appendChild(note);
        }
        note.textContent = problem;
    }

    function setFormMessage(form, text) {
        var box = form.querySelector('.form-error-message');
        if (!text) {
            if (box) box.remove();
            return;
        }
        if (!box) {
            box = document.createElement('div');
            box.className = 'form-error-message';
            box.setAttribute('role', 'alert');
            form.prepend(box);
        }
        box.textContent = text;
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function checkAll(form) {
        var allFine = true;
        form.querySelectorAll('input, select, textarea').forEach(function (field) {
            if (field.name === 'website') return;
            var problem = fieldProblem(field);
            showProblem(field, problem);
            if (problem) allFine = false;
        });
        return allFine;
    }

    function showSent(form) {
        var done = document.createElement('div');
        done.className = 'form-success';
        done.setAttribute('role', 'status');
        done.textContent = TEXT.sent[form.id];
        form.parentElement.appendChild(done);
        form.hidden = true;
    }

    function initForm(form) {
        var button = form.querySelector('button[type="submit"]');
        var buttonText = button.textContent;

        form.querySelectorAll('input, select, textarea').forEach(function (field) {
            field.addEventListener('blur', function () { if (field.value.trim() !== '') showProblem(field, fieldProblem(field)); });
            field.addEventListener('input', function () {
                if (field.classList.contains('error')) showProblem(field, fieldProblem(field));
                if (!form.querySelector('.error')) setFormMessage(form, '');
            });
        });

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            if (!checkAll(form)) {
                setFormMessage(form, TEXT.fixFields);
                return;
            }
            setFormMessage(form, '');
            var trap = form.querySelector('input[name="website"]');
            if (trap && trap.value !== '') {   // a robot filled the hidden box: look sent, send nothing
                showSent(form);
                return;
            }
            if (typeof window.emailjs === 'undefined') {
                setFormMessage(form, TEXT.unavailable);
                return;
            }
            button.disabled = true;
            button.textContent = TEXT.sending;
            window.emailjs.sendForm(EMAILJS.serviceId, EMAILJS.templates[form.id], form)
                .then(function () {
                    showSent(form);
                })
                .catch(function () {
                    button.textContent = TEXT.failed;
                    setTimeout(function () {
                        button.textContent = buttonText;
                        button.disabled = false;
                    }, BUTTON_RESET_MS);
                });
        });
    }

    if (typeof document !== 'undefined') {
        document.addEventListener('DOMContentLoaded', function () {
            if (typeof window.emailjs !== 'undefined') window.emailjs.init(EMAILJS.publicKey);
            Object.keys(EMAILJS.templates).forEach(function (id) {
                var form = document.getElementById(id);
                if (form) initForm(form);
            });
        });
    }

    if (typeof module !== 'undefined') {
        module.exports = { isTzMobile: isTzMobile, isEmail: isEmail, isFutureDateTime: isFutureDateTime, isGuestCount: isGuestCount, fieldProblem: fieldProblem, MAX_PEOPLE: MAX_PEOPLE, TEXT: TEXT };
    }
})();
