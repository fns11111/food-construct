'use strict';

// Уведомление: создаётся динамически, кнопка «Окей» его закрывает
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
