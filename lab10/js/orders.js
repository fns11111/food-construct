'use strict';

// Страница «Заказы»: история заказов, просмотр, редактирование, удаление
let orders = [];

// Поля заказа с id блюд и подписи к ним
const DISH_FIELDS = [
    { field: 'soup_id', title: 'Суп' },
    { field: 'main_course_id', title: 'Основное блюдо' },
    { field: 'salad_id', title: 'Салат или стартер' },
    { field: 'drink_id', title: 'Напиток' },
    { field: 'dessert_id', title: 'Десерт' }
];

const ASAP_TEXT = 'Как можно скорее (с 07:00 до 23:00)';

function findDish(id) {
    if (id === null || id === undefined) {
        return null;
    }
    return dishes.find(dish => String(dish.id) === String(id)) || null;
}

// Блюда заказа в порядке категорий
function getOrderDishes(order) {
    return DISH_FIELDS
        .map(({ field, title }) => ({ title, id: order[field], dish: findDish(order[field]) }))
        .filter(item => item.id !== null && item.id !== undefined);
}

function getOrderCost(order) {
    return getOrderDishes(order).reduce((sum, item) => sum + (item.dish ? item.dish.price : 0), 0);
}

function parseDate(value) {
    // Сервер может прислать "2024-11-25 13:24:00" — приводим к формату ISO
    return new Date(String(value).replace(' ', 'T'));
}

function formatDate(value) {
    const date = parseDate(value);
    if (Number.isNaN(date.getTime())) {
        return value || '';
    }
    const pad = number => String(number).padStart(2, '0');
    return pad(date.getDate()) + '.' + pad(date.getMonth() + 1) + '.' + date.getFullYear() +
        ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes());
}

function formatTime(value) {
    return value ? String(value).slice(0, 5) : '';
}

function getDeliveryText(order) {
    return order.delivery_type === 'by_time' && order.delivery_time ? formatTime(order.delivery_time) : ASAP_TEXT;
}

// ---------- Таблица ----------

function createActionButton(icon, label, onClick) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'action-btn';
    button.title = label;
    button.setAttribute('aria-label', label);
    const i = document.createElement('i');
    i.className = 'bi ' + icon;
    button.append(i);
    button.addEventListener('click', onClick);
    return button;
}

function renderOrders() {
    const table = document.getElementById('orders-table');
    const tbody = document.getElementById('orders-body');
    const message = document.getElementById('orders-message');
    tbody.innerHTML = '';

    if (orders.length === 0) {
        table.hidden = true;
        message.hidden = false;
        message.innerHTML = 'Заказов пока нет. Соберите ланч на странице <a href="lunch.html">Собрать ланч</a>.';
        return;
    }

    message.hidden = true;
    table.hidden = false;

    orders.forEach((order, index) => {
        const row = document.createElement('tr');
        const names = getOrderDishes(order).map(item => item.dish ? item.dish.name : 'Блюдо №' + item.id);

        [
            String(index + 1),
            formatDate(order.created_at),
            names.join(', '),
            getOrderCost(order) + ' ₽',
            getDeliveryText(order)
        ].forEach(text => {
            const cell = document.createElement('td');
            cell.textContent = text;
            row.append(cell);
        });

        const actions = document.createElement('td');
        actions.className = 'actions-cell';
        actions.append(
            createActionButton('bi-eye', 'Подробнее', () => showOrderDetails(order)),
            createActionButton('bi-pencil', 'Редактирование', () => showEditForm(order)),
            createActionButton('bi-trash', 'Удаление', () => showDeleteConfirm(order))
        );
        row.append(actions);
        tbody.append(row);
    });
}

// Загрузка заказов; сортировка по дате оформления — новые сначала
async function loadOrders() {
    const data = await getOrders();
    orders = (Array.isArray(data) ? data : [])
        .sort((a, b) => parseDate(b.created_at) - parseDate(a.created_at));
    renderOrders();
}

// ---------- Общие части окон ----------

function createRow(label, value) {
    const row = document.createElement('div');
    row.className = 'modal-row';
    const name = document.createElement('span');
    name.textContent = label;
    const content = document.createElement('span');
    if (value instanceof Node) {
        content.append(value);
    } else {
        content.textContent = value;
    }
    row.append(name, content);
    return row;
}

function createHeading(text) {
    const heading = document.createElement('h4');
    heading.textContent = text;
    return heading;
}

function createComposition(order) {
    const block = document.createDocumentFragment();
    block.append(createHeading('Состав заказа'));
    getOrderDishes(order).forEach(item => {
        const text = item.dish ? item.dish.name + ' (' + item.dish.price + ' ₽)' : 'Блюдо №' + item.id;
        block.append(createRow(item.title, text));
    });
    const total = document.createElement('p');
    total.className = 'modal-total';
    total.textContent = 'Стоимость: ' + getOrderCost(order) + ' ₽';
    block.append(total);
    return block;
}

// ---------- «Подробнее» ----------

function showOrderDetails(order) {
    const content = document.createDocumentFragment();
    content.append(
        createRow('Дата оформления', formatDate(order.created_at)),
        createHeading('Доставка'),
        createRow('Имя получателя', order.full_name),
        createRow('Адрес доставки', order.delivery_address),
        createRow('Время доставки', getDeliveryText(order)),
        createRow('Телефон', order.phone),
        createRow('Email', order.email)
    );
    if (order.comment) {
        const comment = document.createElement('p');
        comment.textContent = order.comment;
        content.append(createHeading('Комментарий'), comment);
    }
    content.append(createComposition(order));

    openModal('Просмотр заказа', content, [
        { text: 'Ок', className: 'modal-btn-light', onClick: closeModal }
    ]);
}

// ---------- «Редактирование» ----------

function createInput(type, name, value, attributes = {}) {
    const input = document.createElement('input');
    input.type = type;
    input.name = name;
    input.id = 'edit-' + name;
    input.value = value || '';
    Object.entries(attributes).forEach(([key, attr]) => input.setAttribute(key, attr));
    return input;
}

function createLabeledRow(text, control) {
    const row = document.createElement('div');
    row.className = 'modal-row';
    const label = document.createElement('label');
    label.textContent = text;
    label.htmlFor = control.id;
    row.append(label, control);
    return row;
}

function createDeliveryTypeRow(order) {
    const group = document.createElement('div');
    group.className = 'modal-radio-group';
    [['now', 'Как можно скорее'], ['by_time', 'Ко времени']].forEach(([value, text]) => {
        const label = document.createElement('label');
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'delivery_type';
        radio.value = value;
        radio.checked = order.delivery_type === value;
        label.append(radio, ' ' + text);
        group.append(label);
    });

    const row = document.createElement('div');
    row.className = 'modal-row';
    const title = document.createElement('span');
    title.textContent = 'Тип доставки';
    row.append(title, group);
    return row;
}

const EDITABLE_FIELDS = ['full_name', 'email', 'phone', 'delivery_address', 'delivery_type', 'delivery_time', 'comment'];

function getEditErrors(values) {
    if (!values.full_name || !values.email || !values.phone || !values.delivery_address) {
        return 'Заполните имя, email, телефон и адрес доставки';
    }
    if (values.delivery_type === 'by_time') {
        if (!values.delivery_time) {
            return 'Укажите время доставки';
        }
        if (values.delivery_time < '07:00' || values.delivery_time > '23:00') {
            return 'Время доставки — с 07:00 до 23:00';
        }
        const now = new Date();
        const current = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
        if (values.delivery_time < current) {
            return 'Время доставки не может быть раньше текущего';
        }
    }
    return null;
}

function showEditForm(order) {
    const form = document.createElement('form');
    form.className = 'modal-form';
    form.noValidate = true;

    const comment = document.createElement('textarea');
    comment.name = 'comment';
    comment.id = 'edit-comment';
    comment.rows = 3;
    comment.value = order.comment || '';

    form.append(
        createRow('Дата оформления', formatDate(order.created_at)),
        createHeading('Доставка'),
        createLabeledRow('Имя получателя', createInput('text', 'full_name', order.full_name)),
        createLabeledRow('Адрес доставки', createInput('text', 'delivery_address', order.delivery_address)),
        createDeliveryTypeRow(order),
        createLabeledRow('Время доставки', createInput('time', 'delivery_time', formatTime(order.delivery_time),
            { min: '07:00', max: '23:00', step: '300' })),
        createLabeledRow('Телефон', createInput('tel', 'phone', order.phone)),
        createLabeledRow('Email', createInput('email', 'email', order.email)),
        createHeading('Комментарий'),
        comment,
        createComposition(order)
    );

    openModal('Редактирование заказа', form, [
        { text: 'Отмена', className: 'modal-btn-light', onClick: closeModal },
        { text: 'Сохранить', className: 'modal-btn-primary', onClick: button => saveOrder(order, form, button) }
    ]);
}

async function saveOrder(order, form, button) {
    const values = {
        full_name: form.full_name.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        delivery_address: form.delivery_address.value.trim(),
        delivery_type: form.delivery_type.value,
        delivery_time: form.delivery_time.value,
        comment: form.comment.value.trim()
    };

    const error = getEditErrors(values);
    if (error) {
        showNotification(error);
        return;
    }

    // Отправляем только изменённые поля
    const changes = {};
    EDITABLE_FIELDS.forEach(field => {
        const oldValue = field === 'delivery_time' ? formatTime(order[field]) : order[field] || '';
        if (values[field] !== oldValue) {
            changes[field] = values[field];
        }
    });
    if (values.delivery_type === 'now') {
        delete changes.delivery_time;
    }

    if (Object.keys(changes).length === 0) {
        closeModal();
        return;
    }

    button.disabled = true;
    try {
        await editOrder(order.id, changes);
        closeModal();
        showNotification('Заказ успешно изменён');
        await loadOrders();
    } catch (requestError) {
        showNotification('Не удалось изменить заказ. ' + requestError.message);
    } finally {
        button.disabled = false;
    }
}

// ---------- «Удаление» ----------

function showDeleteConfirm(order) {
    const text = document.createElement('p');
    text.textContent = 'Вы уверены, что хотите удалить заказ?';

    openModal('Удаление заказа', text, [
        { text: 'Отмена', className: 'modal-btn-light', onClick: closeModal },
        { text: 'Да', className: 'modal-btn-danger', onClick: button => deleteOrder(order, button) }
    ]);
}

async function deleteOrder(order, button) {
    button.disabled = true;
    try {
        await removeOrder(order.id);
        closeModal();
        showNotification('Заказ успешно удалён');
        await loadOrders();
    } catch (requestError) {
        showNotification('Не удалось удалить заказ. ' + requestError.message);
    } finally {
        button.disabled = false;
    }
}

// ---------- Запуск ----------

async function init() {
    const message = document.getElementById('orders-message');
    try {
        // Блюда нужны для названий и цен в составе заказа
        dishes = await loadDishes();
    } catch (error) {
        console.error(error);
    }
    try {
        await loadOrders();
    } catch (error) {
        console.error(error);
        message.hidden = false;
        message.textContent = 'Не удалось загрузить заказы. ' + error.message;
    }
}

init();
