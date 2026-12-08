'use strict';

// Запасной режим API на случай, когда сервер недоступен.
// Отвечает в том же формате, что и API курса: блюда загружаются из data/dishes.json,
// заказы хранятся в localStorage браузера отдельно для каждого api_key.

const LOCAL_DISHES_URL = 'data/dishes.json';
const LOCAL_ORDERS_KEY = 'localApiOrders';
const LOCAL_MAX_ORDERS = 10;

function jsonResponse(data, status = 200) {
    return new Response(JSON.stringify(data), {
        status,
        headers: { 'Content-Type': 'application/json' }
    });
}

function readLocalOrders() {
    try {
        const orders = JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY));
        return Array.isArray(orders) ? orders : [];
    } catch {
        return [];
    }
}

function writeLocalOrders(orders) {
    localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders));
}

function nowDateTime() {
    const now = new Date();
    const pad = number => String(number).padStart(2, '0');
    return now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate()) + ' ' +
        pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
}

// Проверка заказа по правилам API
function validateLocalOrder(order) {
    const required = ['full_name', 'email', 'phone', 'delivery_address', 'delivery_type', 'drink_id'];
    const missing = required.filter(field => order[field] === undefined || order[field] === null || order[field] === '');
    if (missing.length > 0) {
        return 'Не заполнены обязательные поля: ' + missing.join(', ');
    }
    if (!['now', 'by_time'].includes(order.delivery_type)) {
        return 'Поле delivery_type может быть только now или by_time';
    }
    if (order.delivery_type === 'by_time') {
        if (!order.delivery_time) {
            return 'Для доставки ко времени нужно указать delivery_time';
        }
        if (order.delivery_time < '07:00' || order.delivery_time > '23:00') {
            return 'Время доставки — с 07:00 до 23:00';
        }
    }
    return null;
}

async function localApi(endpoint, options = {}) {
    const url = new URL(endpoint, 'http://local');
    const method = (options.method || 'GET').toUpperCase();

    if (url.pathname === '/labs/api/dishes') {
        return fetch(LOCAL_DISHES_URL);
    }

    const match = url.pathname.match(/^\/labs\/api\/orders(?:\/(\d+))?$/);
    if (!match) {
        return jsonResponse({ error: 'Не найдено' }, 404);
    }

    const apiKey = url.searchParams.get('api_key');
    if (!apiKey) {
        return jsonResponse({
            error: 'Для получения доступа к API необходимо пройти процедуру авторизации. ' +
                'Для этого нужно передать в запросе персональный API Key.'
        }, 401);
    }

    const all = readLocalOrders();
    const mine = all.filter(order => order.api_key === apiKey);
    const id = match[1] ? Number(match[1]) : null;
    const body = options.body ? JSON.parse(options.body) : {};
    const publicOrder = ({ api_key: _key, ...order }) => order;

    if (id === null && method === 'GET') {
        return jsonResponse(mine.map(publicOrder));
    }

    if (id === null && method === 'POST') {
        if (mine.length >= LOCAL_MAX_ORDERS) {
            return jsonResponse({ error: 'Нельзя хранить больше 10 заказов. Удалите старый заказ.' }, 400);
        }
        const error = validateLocalOrder(body);
        if (error) {
            return jsonResponse({ error }, 400);
        }
        const order = {
            ...body,
            id: all.reduce((max, item) => Math.max(max, item.id), 0) + 1,
            created_at: nowDateTime(),
            updated_at: nowDateTime(),
            api_key: apiKey
        };
        all.push(order);
        writeLocalOrders(all);
        return jsonResponse(publicOrder(order));
    }

    const order = mine.find(item => item.id === id);
    if (!order) {
        return jsonResponse({ error: 'Заказ не найден' }, 404);
    }

    if (method === 'GET') {
        return jsonResponse(publicOrder(order));
    }

    if (method === 'PUT') {
        const updated = { ...order, ...body, id: order.id, created_at: order.created_at, api_key: apiKey };
        const error = validateLocalOrder(updated);
        if (error) {
            return jsonResponse({ error }, 400);
        }
        updated.updated_at = nowDateTime();
        writeLocalOrders(all.map(item => (item === order ? updated : item)));
        return jsonResponse(publicOrder(updated));
    }

    if (method === 'DELETE') {
        writeLocalOrders(all.filter(item => item !== order));
        return jsonResponse(publicOrder(order));
    }

    return jsonResponse({ error: 'Метод не поддерживается' }, 405);
}
