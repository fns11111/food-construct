'use strict';

// Массив блюд
// eslint-disable-next-line no-unused-vars
const dishes = [
    {
        keyword: 'borsch',
        name: 'Борщ с говядиной',
        price: 280,
        category: 'soup',
        kind: 'meat',
        count: '300 г',
        image: '../images/borsch.jpg'
    },
    {
        keyword: 'mushroom_soup',
        name: 'Крем-суп из белых грибов',
        price: 320,
        category: 'soup',
        kind: 'veg',
        count: '250 г',
        image: '../images/mushroom_soup.jpg'
    },
    {
        keyword: 'tom_yam',
        name: 'Том Ям с креветками',
        price: 450,
        category: 'soup',
        kind: 'fish',
        count: '350 г',
        image: '../images/tom_yam.jpg'
    },
    {
        keyword: 'gaspacho',
        name: 'Гаспачо',
        price: 250,
        category: 'soup',
        kind: 'veg',
        count: '300 г',
        image: '../images/gaspacho.jpg'
    },
    {
        keyword: 'ukha',
        name: 'Уха по-фински',
        price: 350,
        category: 'soup',
        kind: 'fish',
        count: '350 г',
        image: '../images/fish.jpg'
    },
    {
        keyword: 'solyanka',
        name: 'Солянка мясная',
        price: 380,
        category: 'soup',
        kind: 'meat',
        count: '350 г',
        image: '../images/solyanka.jpg'
    },
    {
        keyword: 'carbonara',
        name: 'Паста карбонара',
        price: 390,
        category: 'main',
        kind: 'meat',
        count: '280 г',
        image: '../images/carbonara.jpg'
    },
    {
        keyword: 'risotto',
        name: 'Ризотто с грибами',
        price: 360,
        category: 'main',
        kind: 'veg',
        count: '300 г',
        image: '../images/risotto.jpg'
    },
    {
        keyword: 'plov',
        name: 'Плов с бараниной',
        price: 350,
        category: 'main',
        kind: 'meat',
        count: '350 г',
        image: '../images/plov.jpg'
    },
    {
        keyword: 'salmon',
        name: 'Лосось на гриле',
        price: 550,
        category: 'main',
        kind: 'fish',
        count: '250 г',
        image: '../images/salmon.jpg'
    },
    {
        keyword: 'cod',
        name: 'Треска с овощами',
        price: 480,
        category: 'main',
        kind: 'fish',
        count: '280 г',
        image: '../images/fish.jpg'
    },
    {
        keyword: 'vegan_bowl',
        name: 'Веган-боул с тофу',
        price: 380,
        category: 'main',
        kind: 'veg',
        count: '300 г',
        image: '../images/vegan_bowl.jpg'
    },
    {
        keyword: 'caesar',
        name: 'Салат Цезарь',
        price: 320,
        category: 'salad',
        kind: 'meat',
        count: '200 г',
        image: '../images/caesar.jpg'
    },
    {
        keyword: 'greek_salad',
        name: 'Греческий салат',
        price: 280,
        category: 'salad',
        kind: 'veg',
        count: '220 г',
        image: '../images/greek_salad.jpg'
    },
    {
        keyword: 'tuna_salad',
        name: 'Салат с тунцом',
        price: 350,
        category: 'salad',
        kind: 'fish',
        count: '180 г',
        image: '../images/fish.jpg'
    },
    {
        keyword: 'feta_salad',
        name: 'Овощной салат с фетой',
        price: 300,
        category: 'salad',
        kind: 'veg',
        count: '200 г',
        image: '../images/feta_salad.jpg'
    },
    {
        keyword: 'bruschetta',
        name: 'Брускетта с томатами',
        price: 220,
        category: 'salad',
        kind: 'veg',
        count: '120 г',
        image: '../images/bruschetta.jpg'
    },
    {
        keyword: 'hummus_plate',
        name: 'Хумус с овощами',
        price: 250,
        category: 'salad',
        kind: 'veg',
        count: '200 г',
        image: '../images/hummus_plate.jpg'
    },
    {
        keyword: 'tea',
        name: 'Чай черный с чабрецом',
        price: 150,
        category: 'drink',
        kind: 'hot',
        count: '400 мл',
        image: '../images/tea.jpg'
    },
    {
        keyword: 'cappuccino',
        name: 'Капучино',
        price: 180,
        category: 'drink',
        kind: 'hot',
        count: '300 мл',
        image: '../images/cappuccino.jpg'
    },
    {
        keyword: 'latte',
        name: 'Латте',
        price: 200,
        category: 'drink',
        kind: 'hot',
        count: '350 мл',
        image: '../images/latte.jpg'
    },
    {
        keyword: 'lemonade',
        name: 'Домашний лимонад',
        price: 200,
        category: 'drink',
        kind: 'cold',
        count: '500 мл',
        image: '../images/lemonade.jpg'
    },
    {
        keyword: 'iced_tea',
        name: 'Холодный чай',
        price: 180,
        category: 'drink',
        kind: 'cold',
        count: '400 мл',
        image: '../images/iced_tea.jpg'
    },
    {
        keyword: 'orange_juice',
        name: 'Апельсиновый сок',
        price: 170,
        category: 'drink',
        kind: 'cold',
        count: '300 мл',
        image: '../images/orange_juice.jpg'
    },
    {
        keyword: 'tiramisu',
        name: 'Тирамису',
        price: 350,
        category: 'dessert',
        kind: 'medium',
        count: '150 г',
        image: '../images/tiramisu.jpg'
    },
    {
        keyword: 'cheesecake',
        name: 'Чизкейк',
        price: 320,
        category: 'dessert',
        kind: 'medium',
        count: '120 г',
        image: '../images/cheesecake.jpg'
    },
    {
        keyword: 'eclair',
        name: 'Эклер',
        price: 180,
        category: 'dessert',
        kind: 'small',
        count: '80 г',
        image: '../images/eclair.jpg'
    },
    {
        keyword: 'macaron',
        name: 'Макарон',
        price: 150,
        category: 'dessert',
        kind: 'small',
        count: '50 г',
        image: '../images/macaron.jpg'
    },
    {
        keyword: 'brownie',
        name: 'Брауни',
        price: 220,
        category: 'dessert',
        kind: 'small',
        count: '90 г',
        image: '../images/brownie.jpg'
    },
    {
        keyword: 'cake_slice',
        name: 'Кусок торта',
        price: 250,
        category: 'dessert',
        kind: 'large',
        count: '200 г',
        image: '../images/cake_slice.jpg'
    }
];
