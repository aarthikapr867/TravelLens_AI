-- TravelLens AI: MySQL Database Schema Setup
-- Run this in your MySQL server to set up the tables manually if you are not using Django Migrations.

CREATE DATABASE IF NOT EXISTS travellens CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE travellens;

-- 1. Destination Table
CREATE TABLE IF NOT EXISTS heritage_destination (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    history TEXT NOT NULL,
    architecture TEXT NOT NULL,
    entry_fee DECIMAL(6,2) NOT NULL DEFAULT 0.00,
    timings VARCHAR(150) NOT NULL,
    best_season VARCHAR(100) NOT NULL,
    latitude DOUBLE NOT NULL,
    longitude DOUBLE NOT NULL,
    image_url VARCHAR(500) NULL,
    image VARCHAR(100) NULL,
    nearby_attractions TEXT NOT NULL,
    photography_tips TEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. User Profile Table (extends django auth_user via OneToOne)
CREATE TABLE IF NOT EXISTS users_profile (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    avatar VARCHAR(100) NULL,
    bio TEXT NULL,
    location VARCHAR(100) NOT NULL,
    created_at DATETIME(6) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES auth_user(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Trip Plans Table
CREATE TABLE IF NOT EXISTS planner_tripplan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    destination VARCHAR(200) NOT NULL,
    budget DECIMAL(10,2) NOT NULL,
    days INT NOT NULL,
    interests VARCHAR(500) NOT NULL,
    travellers INT NOT NULL DEFAULT 1,
    generated_itinerary LONGTEXT NOT NULL,
    budget_allocation LONGTEXT NOT NULL,
    travel_tips LONGTEXT NOT NULL,
    created_at DATETIME(6) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES auth_user(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Saved Places (Wishlist) Table
CREATE TABLE IF NOT EXISTS heritage_savedplace (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    destination_id INT NOT NULL,
    saved_at DATETIME(6) NOT NULL,
    UNIQUE KEY unique_user_destination (user_id, destination_id),
    FOREIGN KEY (user_id) REFERENCES auth_user(id) ON DELETE CASCADE,
    FOREIGN KEY (destination_id) REFERENCES heritage_destination(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Reviews Table
CREATE TABLE IF NOT EXISTS reviews_review (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    destination_id INT NOT NULL,
    rating INT NOT NULL,
    comment TEXT NOT NULL,
    created_at DATETIME(6) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES auth_user(id) ON DELETE CASCADE,
    FOREIGN KEY (destination_id) REFERENCES heritage_destination(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Gallery Table
CREATE TABLE IF NOT EXISTS gallery_galleryimage (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    image VARCHAR(100) NOT NULL,
    caption VARCHAR(200) NOT NULL,
    uploaded_at DATETIME(6) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES auth_user(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
