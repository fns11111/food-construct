'use strict';

// Проверка состава ланча. Допустимые варианты (десерт можно добавить к любому):
// 1) суп + главное + салат + напиток   2) суп + главное + напиток
// 3) суп + салат + напиток             4) главное + салат + напиток
// 5) главное + напиток
// Возвращает текст уведомления или null, если состав подходит.
function getOrderError(order) {
    const hasSoup = order.soup !== null;
    const hasMain = order.main !== null;
    const hasSalad = order.salad !== null;
    const hasDrink = order.drink !== null;
    const hasDessert = order.dessert !== null;

    if (!hasSoup && !hasMain && !hasSalad && !hasDrink && !hasDessert) {
        return 'Ничего не выбрано. Выберите блюда для заказа';
    }
    if (hasSoup && !hasMain && !hasSalad) {
        return 'Выберите главное блюдо/салат/стартер';
    }
    if (hasSalad && !hasSoup && !hasMain) {
        return 'Выберите суп или главное блюдо';
    }
    if (!hasSoup && !hasMain && !hasSalad) {
        // выбраны только напиток и/или десерт
        return 'Выберите главное блюдо';
    }
    if (!hasDrink) {
        return 'Выберите напиток';
    }
    return null;
}

// Уведомление создаётся динамически при каждой неудачной попытке отправки
function showNotification(message) {
    const old = document.querySelector('.notification-overlay');
    if (old) {
        old.remove();
    }

    const overlay = document.createElement('div');
    overlay.className = 'notification-overlay';

    const box = document.createElement('div');
    box.className = 'notification-box';

    const text = document.createElement('p');
    text.textContent = message;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'notif-ok';
    button.textContent = 'Окей';
    button.addEventListener('click', () => overlay.remove());

    box.append(text, button);
    overlay.append(box);
    document.body.append(overlay);
    button.focus();
}
