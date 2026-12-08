'use strict';

renderDishes();
updateOrder();

// Клик по кнопке «Добавить» в любой карточке
document.querySelector('.menu-main').addEventListener('click', event => {
    const button = event.target.closest('.dish-card button');
    if (button) {
        selectDish(button.closest('.dish-card'));
    }
});

// Кнопка «Сбросить» очищает и форму, и выбранные блюда
document.querySelector('.order-form').addEventListener('reset', resetOrder);
