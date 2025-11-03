'use strict';

const form = document.querySelector('.form-variant7');
const td7 = document.querySelector('#my-variant');
const colorInput = document.querySelector('#color');
const rows = document.querySelectorAll('tr');
let clickTimeout;

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const outputDiv = document.querySelector('.sent-data');

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const isFormValid = formValidation(data);

    if (isFormValid) {
        outputDiv.innerHTML = `
            <h2>Введені дані</h2>
            <p>ПІБ: ${data.name}</p>
            <p>Варіант: ${data.variant}</p>
            <p>Номер телефону: ${data.phone}</p>
            <p>Факультет: ${data.faculty}</p>
            <p>Адреса: ${data.address}</p>
        `;
    }
});

function formValidation(data) {
    if (!(/\p{Alpha}{2,}\s\p{Alpha}\.\p{Alpha}\./u.test(data.name))) {
        alert('Некоректний запис імені. Приклад: "Сидоров В.І."');
        return false;
    }

    if (!data.variant || data.variant === '00' || !(/\b\d{2}\b/.test(data.variant))) {
        alert('Некоректний запис варіанта. Варіант повинен містити дві цифри і не бути 00');
        return false;
    }

    if (!data.phone || !(/\(\d{3}\)-\d{3}-\d{2}-\b\d{2}\b/.test(data.phone))) {
        alert('Некоректний запис номеру телефона. Приклад: (123)-456-78-90');
        return false;
    }

    if (!data.faculty || !(/^\p{Alpha}{4}$/u.test(data.faculty))) {
        alert('Некоректний запис факультету. Назва повинна містити 4 літери. Приклад: ФІОТ');
        return false;
    }

    // ✅ НОВИЙ РЕГУЛЯРНИЙ ВИРАЗ — дозволяє текстову адресу (місто + будь-які літери)
    if (!data.address || !(/^м\.\s?[A-Za-zА-Яа-яІіЇїЄєҐґ'\-\s]+$/u.test(data.address))) {
        alert('Некоректний запис адреси. Приклад: "м. Львів" або "м. Нова Каховка"');
        return false;
    }

    return true;
}

// 🎨 Робота з таблицею кольорів
td7.addEventListener('mouseenter', (e) => {
    if (e.target.tagName === "TD" && e.target.id === "my-variant") {
        e.target.style.backgroundColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
        e.target.style.color = '#' + Math.floor(Math.random() * 16777215).toString(16);
    }
});

td7.addEventListener('click', (e) => {
    if (e.target.tagName === "TD" && e.target.id === "my-variant") {
        clickTimeout = setTimeout(() => {
            colorInput.style.top = e.clientY + 'px';
            colorInput.style.left = e.clientX + 'px';
            colorInput.click();
        }, 250);
    }
});

clearTimeout(clickTimeout);

colorInput.addEventListener('input', (e) => {
    td7.style.backgroundColor = e.target.value;
});

td7.addEventListener('dblclick', (e) => {
    if (e.target.tagName === "TD" && e.target.id === "my-variant") {
        rows[1].style.backgroundColor = td7.style.backgroundColor;
        rows[3].style.backgroundColor = td7.style.backgroundColor;
        rows[5].style.backgroundColor = td7.style.backgroundColor;
    }
});
