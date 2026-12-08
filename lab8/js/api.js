'use strict';

// Сервер API (эмулятор API курса, см. документацию api-docs)
const API_BASE = 'https://api.rozetkaimg.me';

// Персональный API-ключ (UUIDv4): по нему сервер отличает заказы пользователя
const API_KEY = '1f6811a1-ffe0-4ecc-b9f6-135803dccb7c';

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

// Загрузка блюд с сервера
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

// Запрос к заказам: api_key всегда передаётся в строке запроса
async function ordersRequest(path, options = {}) {
    const endpoint = '/labs/api/orders' + path + '?api_key=' + encodeURIComponent(API_KEY);
    const response = await apiFetch(endpoint, options);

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

function jsonOptions(method, data) {
    return {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    };
}

// POST /labs/api/orders — создать заказ
function createOrder(orderData) {
    return ordersRequest('', jsonOptions('POST', orderData));
}

// GET /labs/api/orders — заказы текущего пользователя
function getOrders() {
    return ordersRequest('');
}

// PUT /labs/api/orders/{id} — изменить заказ (передаются только изменённые поля)
function editOrder(id, changes) {
    return ordersRequest('/' + id, jsonOptions('PUT', changes));
}

// DELETE /labs/api/orders/{id} — удалить заказ
function removeOrder(id) {
    return ordersRequest('/' + id, { method: 'DELETE' });
}

// Сообщение, если меню не удалось загрузить
function showLoadError(container) {
    const message = document.createElement('p');
    message.className = 'load-error';
    message.textContent = 'Не удалось загрузить меню. Обновите страницу или попробуйте позже.';
    container.prepend(message);
}
