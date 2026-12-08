'use strict';

renderDishes();
updateOrder();

document.querySelector('.menu-main').addEventListener('click', event => {
    // Кнопка «Добавить» в карточке блюда
    const addButton = event.target.closest('.dish-card button');
    if (addButton) {
        selectDish(addButton.closest('.dish-card'));
        return;
    }

    // Кнопка фильтра
    const filterButton = event.target.closest('.filter-btn');
    if (filterButton) {
        onFilterClick(filterButton);
    }
});

document.querySelector('.order-form').addEventListener('reset', resetOrder);
