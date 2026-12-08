'use strict';

// Страница «Оформить заказ»
let order = {};

const SUMMARY_CATEGORIES = {
    soup: { title: 'Суп', empty: 'Не выбран' },
    main: { title: 'Главное блюдо', empty: 'Не выбрано' },
    salad: { title: 'Салат или стартер', empty: 'Не выбран' },
    drink: { title: 'Напиток', empty: 'Не выбран' },
    dessert: { title: 'Десерт', empty: 'Не выбран' }
};

// Блок «Состав заказа»: карточки выбранных блюд с кнопкой «Удалить»
function renderOrderCards() {
    const grid = document.getElementById('order-grid');
    grid.innerHTML = '';

    CATEGORY_KEYS.forEach(key => {
        if (order[key]) {
            grid.append(createDishCard(order[key], 'Удалить'));
        }
    });

    document.getElementById('order-empty').hidden = !isOrderEmpty(order);
}

// Левая часть формы: выбранные блюда, цены и итоговая стоимость
function updateSummary() {
    const items = document.getElementById('order-items');
    items.innerHTML = '';

    Object.entries(SUMMARY_CATEGORIES).forEach(([key, info]) => {
        const block = document.createElement('div');
        block.className = 'order-category';

        const title = document.createElement('h4');
        title.textContent = info.title;

        const text = document.createElement('p');
        text.textContent = order[key] ? order[key].name + ' ' + order[key].price + ' ₽' : info.empty;

        block.append(title, text);
        items.append(block);
    });

    document.getElementById('total-price').textContent = getTotal(order) + ' ₽';
}

function removeDish(card) {
    const dish = dishes.find(item => item.keyword === card.getAttribute('data-dish'));
    if (!dish) {
        return;
    }
    order[dish.category] = null;
    saveSelectedIds(order);
    card.remove();
    document.getElementById('order-empty').hidden = !isOrderEmpty(order);
    updateSummary();
}

// Данные для POST /labs/api/orders
function buildOrderData(form) {
    const data = {
        full_name: form.full_name.value.trim(),
        email: form.email.value.trim(),
        subscribe: form.subscribe.checked ? 1 : 0,
        phone: form.phone.value.trim(),
        delivery_address: form.delivery_address.value.trim(),
        delivery_type: form.delivery_type.value,
        comment: form.comment.value.trim()
    };
    if (data.delivery_type === 'by_time') {
        data.delivery_time = form.delivery_time.value;
    }

    const idFields = {
        soup: 'soup_id',
        main: 'main_course_id',
        salad: 'salad_id',
        drink: 'drink_id',
        dessert: 'dessert_id'
    };
    Object.entries(idFields).forEach(([key, field]) => {
        if (order[key]) {
            data[field] = order[key].id;
        }
    });
    return data;
}

// Время «ко времени» не может быть раньше текущего
function getTimeError(form) {
    if (form.delivery_type.value !== 'by_time') {
        return null;
    }
    const time = form.delivery_time.value;
    if (!time) {
        return 'Укажите время доставки';
    }
    const now = new Date();
    const current = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    if (time < current) {
        return 'Время доставки не может быть раньше текущего';
    }
    return null;
}

async function onSubmit(event) {
    event.preventDefault();
    const form = event.target;

    const error = getOrderError(order) || getTimeError(form);
    if (error) {
        showNotification(error);
        return;
    }

    const button = form.querySelector('.btn-submit');
    button.disabled = true;
    try {
        await createOrder(buildOrderData(form));
        // Успешно — очищаем выбранные блюда
        clearSelectedIds();
        order = restoreOrder(dishes);
        form.reset();
        form.delivery_time.required = false;
        renderOrderCards();
        updateSummary();
        showNotification('Заказ успешно оформлен!');
    } catch (requestError) {
        // Ошибка — выбранные блюда остаются в localStorage
        showNotification('Не удалось оформить заказ. ' + requestError.message);
    } finally {
        button.disabled = false;
    }
}

async function init() {
    try {
        dishes = await loadDishes();
    } catch (error) {
        console.error(error);
        showLoadError(document.getElementById('order-content'));
    }
    order = restoreOrder(dishes);
    renderOrderCards();
    updateSummary();
}

document.getElementById('order-grid').addEventListener('click', event => {
    const button = event.target.closest('.dish-card button');
    if (button) {
        removeDish(button.closest('.dish-card'));
    }
});

const orderForm = document.getElementById('order-form');
orderForm.addEventListener('submit', onSubmit);

// Время обязательно, только если выбрано «Ко времени»
orderForm.addEventListener('change', event => {
    if (event.target.name === 'delivery_type') {
        orderForm.delivery_time.required = event.target.value === 'by_time';
    }
});

init();
