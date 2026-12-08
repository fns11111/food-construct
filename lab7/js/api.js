'use strict';

// Сервер API (эмулятор API курса, см. документацию api-docs)
const API_BASE = 'https://api.rozetkaimg.me';

// Массив блюд заполняется данными с сервера
let dishes = [];

// В API главные блюда могут приходить с категорией "main-course"
const CATEGORY_ALIASES = {
    'main-course': 'main'
};

// Если сервер не отвечает, запросы обрабатывает запасной режим (js/local-api.js).
// Признак запоминается до закрытия вкладки, чтобы не ждать сервер при каждом запросе.
let useLocalApi = sessionStorage.getItem('useLocalApi') === '1';

async function apiFetch(endpoint, options = {}) {
    if (!useLocalApi) {
        try {
            const response = await fetch(API_BASE + endpoint, { ...options, signal: AbortSignal.timeout(4000) });
            if (response.status < 500) {
                return response;
            }
        } catch (error) {
            console.warn(error);
        }
        useLocalApi = true;
        sessionStorage.setItem('useLocalApi', '1');
        console.warn('Сервер API недоступен — включён запасной режим');
    }
    return localApi(endpoint, options);
}

// Загрузка блюд с сервера через fetch
async function loadDishes() {
    const response = await apiFetch('/labs/api/dishes');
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
