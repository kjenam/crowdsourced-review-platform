
INSERT INTO categories (category_name)
VALUES ('Restaurant'), ('Shop'), ('Service');


INSERT INTO businesses (name, category_id, address, city, description, avg_rating)
VALUES
('Idli & More', 1, 'Ranikamlapati, Bhopal', 'Bhopal', 'South Indian Restaurant', 4.5),
('Fashion Hub', 2, 'New Market, Bhopal', 'Bhopal', 'Clothes', 4.2),
('Quick Fix', 3, 'MP Nagar, Bhopal', 'Bhopal', 'Electronics repair services', 4.0),
('LearnWell Academy', 4, 'Sector 12, Bhopal', 'Bhopal', 'Coaching for students', 4.8);

INSERT INTO users (name, email, password, role)
VALUES 
('Govind', 'govind@gmail.com', 'hashed', 'user'),
('Shruti', 'shruti@gmail.com', 'shruti000', 'admin'),
('Priya', 'priya@gmail.com', 'priya000', 'seller'),
('Himanshu', 'him@gmail.com', 'him1050', 'user');


INSERT INTO reviews (user_id, business_id, comment, status)
VALUES
(1, 1, 'Delicious food, great service!', 'approved'),
(4, 2, 'Loved the collection, friendly staff.', 'approved'),
(3, 3, 'Quick repair, but a bit expensive.', 'pending'),
(2, 4, 'Excellent coaching sessions.', 'approved');

INSERT INTO ratings (review_id, quality, service, value, average)
VALUES
(1, 5, 5, 4, 4.67),
(2, 4, 5, 4, 4.33),
(3, 3, 4, 3, 3.33),
(4, 5, 5, 5, 5.0);
