	
-- ===================================================
-- Database: schedio
-- ===================================================
CREATE DATABASE IF NOT EXISTS schedio;
USE schedio;

-- ===================================================
-- Table: users
-- ===================================================

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    role VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
ALTER TABLE users
ADD COLUMN bio TEXT NULL,
ADD COLUMN avatarUrl VARCHAR(255) NULL;

-- Tasks

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  deadline DATE,
  notes TEXT,
  team VARCHAR(50),
  status ENUM('todo','in_progress','done') DEFAULT 'todo',
  progress INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE schedules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  content VARCHAR(255) NOT NULL,
  note TEXT,
  date DATE NOT NULL,
  day_of_week VARCHAR(20) GENERATED ALWAYS AS (DAYNAME(date)) STORED,
  status ENUM('todo','inprogress','done') DEFAULT 'todo',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- Activities
CREATE TABLE activities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    activity_name VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    progress INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Docs
CREATE TABLE docs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    file_path VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
ALTER TABLE docs ADD COLUMN description TEXT AFTER title;
CREATE TABLE chat (
    id INT AUTO_INCREMENT PRIMARY KEY,
    senderId INT NOT NULL,
    receiverId VARCHAR(255) NOT NULL, -- bisa 'all' untuk broadcast
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);


SELECT * FROM chat ;
