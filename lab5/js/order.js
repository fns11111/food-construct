'use strict';

// Категории блока «Ваш заказ»: заголовок и текст, если блюдо не выбрано
const ORDER_CATEGORIES = {
    soup: { title: 'Суп', empty: 'Блюдо не выбрано' },
    main: { title: 'Главное блюдо', empty: 'Блюдо не выбрано' },
    salad: { title: 'Салат или стартер', empty: 'Блюдо не выбрано' },
    drink: { title: 'Напиток', empty: 'Напиток не выбран' },
    dessert: { title: 'Десерт', empty: 'Десерт не выбран' }
};

// Выбранные блюда: по одному в каждой категории
const order = {};
Object.keys(ORDER_CATEGORIES).forEach(key => {
    order[key] = null;
});

function updateOrder() {
    const items = document.getElementById('order-items');
    const totalBlock = document.getElementById('order-total');
    const selected = Object.values(order).filter(dish => dish !== null);

    items.innerHTML = '';

    if (selected.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'order-empty';
        empty.textContent = 'Ничего не выбрано';
        items.append(empty);
        totalBlock.hidden = true;
    } else {
        Object.entries(ORDER_CATEGORIES).forEach(([key, info]) => {
            const block = document.createElement('div');
            block.className = 'order-category';

            const title = document.createElement('h4');
            title.textContent = info.title;

            const text = document.createElement('p');
            const dish = order[key];
            text.textContent = dish ? dish.name + ' ' + dish.price + ' ₽' : info.empty;

            block.append(title, text);
            items.append(block);
        });

        const total = selected.reduce((sum, dish) => sum + dish.price, 0);
        document.getElementById('total-price').textContent = total + ' ₽';
        totalBlock.hidden = false;
    }

    // В скрытые поля формы записываем keyword выбранных блюд
    Object.keys(ORDER_CATEGORIES).forEach(key => {
        document.getElementById('input-' + key).value = order[key] ? order[key].keyword : '';
    });
}

// Выбор блюда: поиск в массиве по data-dish
function selectDish(card) {
    const dish = dishes.find(item => item.keyword === card.getAttribute('data-dish'));
    if (!dish) {
        return;
    }

    order[dish.category] = dish;

    // Рамка только у выбранной карточки своей категории
    document.querySelectorAll('#grid-' + dish.category + ' .dish-card').forEach(item => {
        item.classList.toggle('selected', item === card);
    });

    updateOrder();
}

function resetOrder() {
    Object.keys(order).forEach(key => {
        order[key] = null;
    });
    document.querySelectorAll('.dish-card.selected').forEach(card => card.classList.remove('selected'));
    updateOrder();
}
