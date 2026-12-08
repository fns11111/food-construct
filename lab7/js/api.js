'use strict';

// Адрес API с блюдами (эмулятор API курса, см. документацию api-docs)
const API_URL = 'https://api.rozetkaimg.me/labs/api/dishes';

// Массив блюд заполняется данными с сервера
let dishes = [];

// В API главные блюда могут приходить с категорией "main-course"
const CATEGORY_ALIASES = {
    'main-course': 'main'
};

// Загрузка блюд с сервера через fetch
async function loadDishes() {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error('Сервер ответил с ошибкой ' + response.status);
    }
    const data = await response.json();

    return data.map(dish => ({
        ...dish,
        category: CATEGORY_ALIASES[dish.category] || dish.category
    }));
}

// Сообщение, если меню не удалось загрузить
function showLoadError() {
    const message = document.createElement('p');
    message.className = 'load-error';
    message.textContent = 'Не удалось загрузить меню. Обновите страницу или попробуйте позже.';
    document.querySelector('.menu-main').prepend(message);
}
