-- MySQL schema for RemindMe app


CREATE DATABASE IF NOT EXISTS reminder;

USE reminder;

CREATE TABLE profiles (
  id CHAR(36) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  role ENUM('admin', 'user') NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE events (
  id CHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  date DATETIME NOT NULL,
  category VARCHAR(255) NOT NULL,
  venue VARCHAR(255) NOT NULL,
  priority ENUM('high', 'medium', 'low') NOT NULL,
  created_by CHAR(36),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES profiles(id)
);

CREATE TABLE user_reminders (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36),
  event_id CHAR(36),
  message TEXT NOT NULL,
  remind_at DATETIME NOT NULL,
  duration_minutes INT NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES profiles(id),
  FOREIGN KEY (event_id) REFERENCES events(id)
);

CREATE TABLE notification_preferences (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36),
  event_id CHAR(36),
  receive_notifications BOOLEAN DEFAULT TRUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES profiles(id),
  FOREIGN KEY (event_id) REFERENCES events(id)
);

CREATE TABLE notifications (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36),
  event_id CHAR(36),
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES profiles(id),
  FOREIGN KEY (event_id) REFERENCES events(id)
);

CREATE TABLE user_passwords (
  user_id CHAR(36) PRIMARY KEY,
  password VARCHAR(255) NOT NULL,
  FOREIGN KEY (user_id) REFERENCES profiles(id)
);
