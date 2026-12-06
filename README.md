https://www.figma.com/design/Tkcl29plky0mG6u4gQvu0W/Landing-page---%D0%A0%D0%B5%D1%81%D1%82%D0%BE%D1%80%D0%B0%D0%BD?node-id=1-18&t=4TIPgKxQVWUrAUU3-0

CREATE TABLE trendingfood (
    id SERIAL PRIMARY KEY,
    img varchar,
    name varchar,
    price varchar
);

INSERT INTO trendingfood (id, img, name, price) VALUES
(1, 'http://localhost:5173/src/assets/food1.png', 'Straw Cake', '$10'),
(2, 'http://localhost:5173/src/assets/food2.png', 'Straw Cake', '$23'),
(3, 'http://localhost:5173/src/assets/food3.png', 'Pancake', '$18'),
(4, 'http://localhost:5173/src/assets/food4.png', 'Special Pizza', '$20'),
(5, 'http://localhost:5173/src/assets/food5.png', 'Meat ball', '$15'),
(6, 'http://localhost:5173/src/assets/food6.png', 'Straw Cake', '$8'),
(7, 'http://localhost:5173/src/assets/food7.png', 'Straw Cake', '$21');
