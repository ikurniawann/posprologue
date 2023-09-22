import { toAbsoluteUrl } from '../../../../../_metronic/helpers'

export const dummyCategoryProduct: {
    id: string;
    title: string;
    image: string;
}[] = [
        {
            id: 'category_lunch',
            title: 'Treatment',
            image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcT49fr7jfalTu6yTTuOprmtX7zBhBRCyQYnbwMK1D9bam7FRWjy',
        },
        {
            id: 'category_salad',
            title: 'Product',
            image: 'https://cdn-icons-png.flaticon.com/512/10843/10843674.png',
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
            title: 'Treatment 1',
            image: 'https://s3-media0.fl.yelpcdn.com/bphoto/S2zF3fJU__c7OzybGzU94g/l.jpg',
            price: 10000,
            discount: 5000,
        },
        {
            id: '2',
            category_id: 'category_lunch',
            title: 'Treatment 2',
            image: 'https://i0.wp.com/www.malilipos.com/wp-content/uploads/2019/12/SPA-Terbaik1.png?w=597&ssl=1',
            price: 10000*2,
        },
        {
            id: '3',
            category_id: 'category_lunch',
            title: 'Treatment 3',
            image: 'https://images.squarespace-cdn.com/content/v1/5bb641a2b2cf794e44cd70cd/1565102872841-3ST3LV20LBCLO4SCHA6K/Massage.jpg?format=1000w',
            price: 10000*3,
        },
        {
            id: '4',
            category_id: 'category_lunch',
            title: 'Treatment 4',
            image: 'https://s3-media0.fl.yelpcdn.com/bphoto/S2zF3fJU__c7OzybGzU94g/l.jpg',
            price: 10000*4,
        },
        {
            id: '5',
            category_id: 'category_lunch',
            title: 'Treatment 5',
            image: 'https://i0.wp.com/www.malilipos.com/wp-content/uploads/2019/12/SPA-Terbaik1.png?w=597&ssl=1',
            price: 10000*5,
        },
        {
            id: '6',
            category_id: 'category_lunch',
            title: 'Treatment 6',
            image: 'https://images.squarespace-cdn.com/content/v1/5bb641a2b2cf794e44cd70cd/1565102872841-3ST3LV20LBCLO4SCHA6K/Massage.jpg?format=1000w',
            price: 10000*6,
        },
        {
            id: '7',
            category_id: 'category_lunch',
            title: 'Treatment 7',
            image: 'https://s3-media0.fl.yelpcdn.com/bphoto/S2zF3fJU__c7OzybGzU94g/l.jpg',
            price: 10000*7,
        },
        {
            id: '8',
            category_id: 'category_lunch',
            title: 'Treatment 8',
            image: 'https://i0.wp.com/www.malilipos.com/wp-content/uploads/2019/12/SPA-Terbaik1.png?w=597&ssl=1',
            price: 10000*8,
        },
        {
            id: '9',
            category_id: 'category_salad',
            title: 'Jasmine Oil',
            image: 'https://i0.wp.com/www.malilipos.com/wp-content/uploads/2019/12/SPA-Terbaik1.png?w=597&ssl=1',
            price: 10000*8,
        },
        {
            id: '10',
            category_id: 'category_salad',
            title: 'Green Tea Oil',
            image: 'https://images.squarespace-cdn.com/content/v1/5bb641a2b2cf794e44cd70cd/1565102872841-3ST3LV20LBCLO4SCHA6K/Massage.jpg?format=1000w',
            price: 10000*8,
        },
        {
            id: '11',
            category_id: 'category_salad',
            title: 'Lavender',
            image: 'https://i0.wp.com/www.malilipos.com/wp-content/uploads/2019/12/SPA-Terbaik1.png?w=597&ssl=1',
            price: 10000*8,
        },
        {
            id: '12',
            category_id: 'category_salad',
            title: 'Hot Stone',
            image: 'https://s3-media0.fl.yelpcdn.com/bphoto/S2zF3fJU__c7OzybGzU94g/l.jpg',
            price: 10000*8,
        },
    ];


