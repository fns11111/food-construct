'use strict';

// Страница «Собрать ланч»: выбор блюд, фильтры, панель оформления заказа
let order = {};

// Панель внизу: стоимость и ссылка «Перейти к оформлению»
function updatePanel() {
    const panel = document.getElementById('checkout-panel');
    const link = document.getElementById('checkout-link');

    panel.hidden = isOrderEmpty(order);
    document.getElementById('panel-total').textContent = getTotal(order) + ' ₽';

    // Ссылка доступна, только если набор блюд — один из вариантов ланча
    const isValid = getOrderError(order) === null;
    link.classList.toggle('disabled', !isValid);
    link.setAttribute('aria-disabled', String(!isValid));
}

function highlightSelected() {
    document.querySelectorAll('.dish-card').forEach(card => {
        const dish = dishes.find(item => item.keyword === card.getAttribute('data-dish'));
        card.classList.toggle('selected', Boolean(dish) && order[dish.category] === dish);
    });
}

function selectDish(card) {
    const dish = dishes.find(item => item.keyword === card.getAttribute('data-dish'));
    if (!dish) {
        return;
    }
    order[dish.category] = dish;
    saveSelectedIds(order);
    highlightSelected();
    updatePanel();
}

async function init() {
    try {
        dishes = await loadDishes();
        renderDishes();
    } catch (error) {
        console.error(error);
        showLoadError(document.querySelector('.menu-main'));
    }
    // При открытии страницы выбор берём из localStorage
    order = restoreOrder(dishes);
    highlightSelected();
    updatePanel();
}

document.querySelector('.menu-main').addEventListener('click', event => {
    const addButton = event.target.closest('.dish-card button');
    if (addButton) {
        selectDish(addButton.closest('.dish-card'));
        return;
    }

    const filterButton = event.target.closest('.filter-btn');
    if (filterButton) {
        onFilterClick(filterButton);
    }
});

// Пока ланч не собран, ссылка не работает и подсказывает, чего не хватает
document.getElementById('checkout-link').addEventListener('click', event => {
    const error = getOrderError(order);
    if (error) {
        event.preventDefault();
        showNotification(error);
    }
});

init();
