'use strict';

// Сервер API (эмулятор API курса, см. документацию api-docs)
const API_BASE = 'https://api.rozetkaimg.me';

// Персональный API-ключ (UUIDv4). Замените на свой ключ из СДО.
const API_KEY = '1f6811a1-ffe0-4ecc-b9f6-135803dccb7c';

// Массив блюд заполняется данными с сервера
let dishes = [];

// В API главные блюда могут приходить с категорией "main-course"
const CATEGORY_ALIASES = {
    'main-course': 'main'
};

// Загрузка блюд с сервера
async function loadDishes() {
    const response = await fetch(API_BASE + '/labs/api/dishes');
    if (!response.ok) {
        throw new Error('Сервер ответил с ошибкой ' + response.status);
    }
    const data = await response.json();

    return data.map(dish => ({
        ...dish,
        category: CATEGORY_ALIASES[dish.category] || dish.category
    }));
}

// Отправка заказа: POST /labs/api/orders, api_key — в строке запроса
async function createOrder(orderData) {
    const url = API_BASE + '/labs/api/orders?api_key=' + encodeURIComponent(API_KEY);
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
    });

    let result = null;
    try {
        result = await response.json();
    } catch {
        result = null;
    }

    if (!response.ok || (result && result.error)) {
        const message = result && result.error ? result.error : 'Сервер ответил с ошибкой ' + response.status;
        throw new Error(message);
    }
    return result;
}

// Сообщение, если меню не удалось загрузить
function showLoadError(container) {
    const message = document.createElement('p');
    message.className = 'load-error';
    message.textContent = 'Не удалось загрузить меню. Обновите страницу или попробуйте позже.';
    container.prepend(message);
}
