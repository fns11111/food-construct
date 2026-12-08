'use strict';

// Создание карточки блюда через DOM
function createDishCard(dish, buttonText = 'Добавить') {
    const card = document.createElement('div');
    card.className = 'dish-card';
    card.setAttribute('data-dish', dish.keyword);

    const img = document.createElement('img');
    img.src = dish.image;
    img.alt = dish.name;

    const price = document.createElement('p');
    price.className = 'dish-price';
    price.textContent = dish.price + ' ₽';

    const name = document.createElement('p');
    name.className = 'dish-name';
    name.textContent = dish.name;

    const weight = document.createElement('p');
    weight.className = 'dish-weight';
    weight.textContent = dish.count;

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = buttonText;

    card.append(img, price, name, weight, button);
    return card;
}

// Вывод всех блюд по секциям, в алфавитном порядке
function renderDishes() {
    const sorted = [...dishes].sort((a, b) => a.name.localeCompare(b.name, 'ru'));

    sorted.forEach(dish => {
        const grid = document.getElementById('grid-' + dish.category);
        if (grid) {
            grid.append(createDishCard(dish));
        }
    });
}
