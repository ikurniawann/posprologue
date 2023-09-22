import { toAbsoluteUrl } from '../../../../../_metronic/helpers'

export const dummyCategoryProduct: {
    id: string;
    title: string;
    image: string;
}[] = [
        {
            id: 'category_lunch',
            title: 'Category 1',
            image: toAbsoluteUrl('/media/svg/food-icons/spaghetti.svg'),
        },
        {
            id: 'category_salad',
            title: 'Category 2',
            image: toAbsoluteUrl('/media/svg/food-icons/salad.svg'),
        },
        {
            id: 'category_burger',
            title: 'Category 3',
            image: toAbsoluteUrl('/media/svg/food-icons/cheeseburger.svg'),
        },
        {
            id: 'category_coffe',
            title: 'Category 4',
            image: toAbsoluteUrl('/media/svg/food-icons/coffee.svg'),
        },
        {
            id: 'category_dessert',
            title: 'Category 5',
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
            title: 'Product 1',
            image: 'https://www.its.ac.id/tmesin/wp-content/uploads/sites/22/2022/07/no-image.png',
            price: 10000,
            discount: 5000,
        },
        {
            id: '2',
            category_id: 'category_lunch',
            title: 'Product 2',
            image: 'https://www.its.ac.id/tmesin/wp-content/uploads/sites/22/2022/07/no-image.png',
            price: 10000*2,
        },
        {
            id: '3',
            category_id: 'category_lunch',
            title: 'Product 3',
            image: 'https://www.its.ac.id/tmesin/wp-content/uploads/sites/22/2022/07/no-image.png',
            price: 10000*3,
        },
        {
            id: '4',
            category_id: 'category_lunch',
            title: 'Product 4',
            image: 'https://www.its.ac.id/tmesin/wp-content/uploads/sites/22/2022/07/no-image.png',
            price: 10000*4,
        },
        {
            id: '5',
            category_id: 'category_lunch',
            title: 'Product 5',
            image: 'https://www.its.ac.id/tmesin/wp-content/uploads/sites/22/2022/07/no-image.png',
            price: 10000*5,
        },
        {
            id: '6',
            category_id: 'category_salad',
            title: 'Product 6',
            image: 'https://www.its.ac.id/tmesin/wp-content/uploads/sites/22/2022/07/no-image.png',
            price: 10000*6,
        },
        {
            id: '7',
            category_id: 'category_lunch',
            title: 'Product 7',
            image: 'https://www.its.ac.id/tmesin/wp-content/uploads/sites/22/2022/07/no-image.png',
            price: 10000*7,
        },
        {
            id: '8',
            category_id: 'category_lunch',
            title: 'Product 8',
            image: 'https://www.its.ac.id/tmesin/wp-content/uploads/sites/22/2022/07/no-image.png',
            price: 10000*8,
        },
    ];


