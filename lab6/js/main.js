'use strict';

renderDishes();
updateOrder();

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

const form = document.querySelector('.order-form');

form.addEventListener('reset', resetOrder);

// Перед отправкой проверяем, что набор блюд — один из вариантов ланча
form.addEventListener('submit', event => {
    const error = getOrderError();
    if (error) {
        event.preventDefault();
        showNotification(error);
    }
});
