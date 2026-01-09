CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    role VARCHAR(10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE categories (
    category_id SERIAL PRIMARY KEY,
    category_name VARCHAR(50)
);


CREATE TABLE businesses (
    business_id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    category_id INT REFERENCES categories(category_id),
    address VARCHAR(255),
    city VARCHAR(50),
    description TEXT,
    avg_rating FLOAT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE reviews (
    review_id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(user_id),
    business_id INT REFERENCES businesses(business_id),
    comment TEXT,
    status VARCHAR(10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE ratings (
    rating_id SERIAL PRIMARY KEY,
    review_id INT REFERENCES reviews(review_id),
    quality INT,
    service INT,
    value INT,
    average FLOAT
);

