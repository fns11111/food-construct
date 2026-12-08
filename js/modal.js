'use strict';

// Модальное окно: заголовок, крестик, содержимое и кнопки внизу
function openModal(title, content, buttons) {
    closeModal();

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');

    const header = document.createElement('div');
    header.className = 'modal-header';
    const heading = document.createElement('h3');
    heading.textContent = title;
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'modal-close';
    close.setAttribute('aria-label', 'Закрыть');
    close.textContent = '×';
    close.addEventListener('click', closeModal);
    header.append(heading, close);

    const body = document.createElement('div');
    body.className = 'modal-body';
    body.append(content);

    const footer = document.createElement('div');
    footer.className = 'modal-footer';
    buttons.forEach(({ text, className, onClick }) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'modal-btn ' + (className || '');
        button.textContent = text;
        button.addEventListener('click', () => onClick(button));
        footer.append(button);
    });

    modal.append(header, body, footer);
    overlay.append(modal);
    overlay.addEventListener('click', event => {
        if (event.target === overlay) {
            closeModal();
        }
    });
    document.body.append(overlay);
    close.focus();
    return modal;
}

function closeModal() {
    const overlay = document.querySelector('.modal-overlay');
    if (overlay) {
        overlay.remove();
    }
}

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !document.querySelector('.notification-overlay')) {
        closeModal();
    }
});
