'use strict';

// Фильтрация блюд одной категории по kind.
// Карточки не удаляются, а скрываются, поэтому выбор в «Ваш заказ» сохраняется.
function applyFilter(section, kind) {
    section.querySelectorAll('.dish-card').forEach(card => {
        const dish = dishes.find(item => item.keyword === card.getAttribute('data-dish'));
        card.hidden = kind !== null && dish.kind !== kind;
    });
}

function onFilterClick(button) {
    const section = button.closest('section');
    const wasActive = button.classList.contains('active');

    section.querySelectorAll('.filter-btn').forEach(item => item.classList.remove('active'));

    if (wasActive) {
        // повторный клик снимает фильтр
        applyFilter(section, null);
    } else {
        button.classList.add('active');
        applyFilter(section, button.getAttribute('data-kind'));
    }
}
