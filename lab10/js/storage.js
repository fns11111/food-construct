'use strict';

// Выбранные блюда хранятся в localStorage в виде id по категориям:
// {"soup": 3, "main": 12, "salad": null, "drink": 20, "dessert": null}
const STORAGE_KEY = 'selectedDishes';
const CATEGORY_KEYS = ['soup', 'main', 'salad', 'drink', 'dessert'];

function loadSelectedIds() {
    try {
        const value = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return value && typeof value === 'object' ? value : {};
    } catch {
        return {};
    }
}

function saveSelectedIds(order) {
    const ids = {};
    CATEGORY_KEYS.forEach(key => {
        ids[key] = order[key] ? order[key].id : null;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

function clearSelectedIds() {
    localStorage.removeItem(STORAGE_KEY);
}

// Восстановление заказа: по сохранённым id находим блюда в данных с сервера
function restoreOrder(allDishes) {
    const ids = loadSelectedIds();
    const order = {};
    CATEGORY_KEYS.forEach(key => {
        const id = ids[key];
        order[key] = id === null || id === undefined ? null
            : allDishes.find(dish => String(dish.id) === String(id) && dish.category === key) || null;
    });
    return order;
}

function getTotal(order) {
    return CATEGORY_KEYS.reduce((sum, key) => sum + (order[key] ? order[key].price : 0), 0);
}

function isOrderEmpty(order) {
    return CATEGORY_KEYS.every(key => order[key] === null);
}
