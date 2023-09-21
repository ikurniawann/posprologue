import { toAbsoluteUrl } from '../../../../../_metronic/helpers'

export const dummyCategoryProduct: {
    id: string;
    title: string;
    image: string;
}[] = [
        {
            id: 'category_lunch',
            title: 'Lunch',
            image: toAbsoluteUrl('/media/svg/food-icons/spaghetti.svg'),
        },
        {
            id: 'category_salad',
            title: 'Salad',
            image: toAbsoluteUrl('/media/svg/food-icons/salad.svg'),
        },
        {
            id: 'category_burger',
            title: 'Burger',
            image: toAbsoluteUrl('/media/svg/food-icons/cheeseburger.svg'),
        },
        {
            id: 'category_coffe',
            title: 'Coffee',
            image: toAbsoluteUrl('/media/svg/food-icons/coffee.svg'),
        },
        {
            id: 'category_dessert',
            title: 'Dessert',
            image: toAbsoluteUrl('/media/svg/food-icons/cheesecake.svg'),
        },
    ];

export const dummyProduct: {
    id: string;
    category_id: string;
    title: string;
    image: string;
    price: number;
    discount?: number;
}[] = [
        {
            id: '1',
            category_id: 'category_lunch',
            title: 'T-Bone Stake',
            image: toAbsoluteUrl('/media/stock/food/img-2.jpg'),
            price: 10000,
            discount: 5000,
        },
        {
            id: '2',
            category_id: 'category_lunch',
            title: 'Chef’s Salmon',
            image: toAbsoluteUrl('/media/stock/food/img-7.jpg'),
            price: 10000*2,
        },
        {
            id: '3',
            category_id: 'category_lunch',
            title: 'Ramen',
            image: toAbsoluteUrl('/media/stock/food/img-8.jpg'),
            price: 10000*3,
        },
        {
            id: '4',
            category_id: 'category_lunch',
            title: 'Chicken Breast',
            image: toAbsoluteUrl('/media/stock/food/img-4.jpg'),
            price: 10000*4,
        },
        {
            id: '5',
            category_id: 'category_lunch',
            title: 'Tenderlion Steak',
            image: toAbsoluteUrl('/media/stock/food/img-10.jpg'),
            price: 10000*5,
        },
        {
            id: '6',
            category_id: 'category_salad',
            title: 'Soup of the Day',
            image: toAbsoluteUrl('/media/stock/food/img-9.jpg'),
            price: 10000*6,
        },
        {
            id: '7',
            category_id: 'category_lunch',
            title: 'Product 1',
            image: toAbsoluteUrl('/media/stock/food/img-7.jpg'),
            price: 10000*7,
        },
        {
            id: '8',
            category_id: 'category_lunch',
            title: 'Product 1',
            image: toAbsoluteUrl('/media/stock/food/img-7.jpg'),
            price: 10000*8,
        },
    ];


