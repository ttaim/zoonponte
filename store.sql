CREATE DATABASE zoon_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER 'zoon_user'@'localhost' IDENTIFIED BY 'zoon_password';
GRANT ALL PRIVILEGES ON zoon_db.* TO 'zoon_user'@'localhost';
FLUSH PRIVILEGES;2