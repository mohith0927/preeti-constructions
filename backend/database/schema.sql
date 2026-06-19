CREATE DATABASE IF NOT EXISTS construction_db;
USE construction_db;

CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  category VARCHAR(80) NOT NULL,
  location VARCHAR(160) NOT NULL,
  description TEXT NOT NULL,
  progress TINYINT UNSIGNED NOT NULL DEFAULT 0,
  image TEXT NOT NULL,
  status VARCHAR(60) NOT NULL DEFAULT 'Planning',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_project_progress CHECK (progress <= 100)
);

ALTER TABLE projects
  MODIFY status VARCHAR(60) NOT NULL DEFAULT 'Planning';

CREATE TABLE IF NOT EXISTS inquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  phone VARCHAR(40),
  message TEXT NOT NULL,
  source VARCHAR(80) NOT NULL DEFAULT 'Website',
  status VARCHAR(40) NOT NULL DEFAULT 'New',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO admins (name, email, password_hash)
SELECT 'Admin', 'admin@preeticonstructions.com', '$2a$12$V.0XMT/h/E7C7tDmZp/5DOpAXi8Uoh8uckep.cXLEvgKi2ZS9/ag2'
WHERE NOT EXISTS (SELECT 1 FROM admins WHERE email = 'admin@preeticonstructions.com');

INSERT INTO projects (title, category, location, description, progress, image, status)
SELECT 'Underground Irrigation Canal Project - Gajwel', 'Infrastructure', 'Gajwel, Telangana',
       'Canal lining, underground flow management, excavation monitoring, and milestone reporting for an irrigation network.',
       72, 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80', 'Ongoing'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'Underground Irrigation Canal Project - Gajwel');

INSERT INTO projects (title, category, location, description, progress, image, status)
SELECT 'Commercial Building Construction - Hyderabad', 'Civil Construction', 'Hyderabad, Telangana',
       'Multi-floor commercial structure with digital quality checks, procurement tracking, and weekly client progress reviews.',
       38, 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80', 'Planning'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'Commercial Building Construction - Hyderabad');

INSERT INTO projects (title, category, location, description, progress, image, status)
SELECT 'Industrial Mechanical Works - Telangana', 'Mechanical Works', 'Telangana',
       'Fabrication, equipment alignment, plant maintenance workflows, and safety-first progress management.',
       64, 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=80', 'Ongoing'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'Industrial Mechanical Works - Telangana');

INSERT INTO projects (title, category, location, description, progress, image, status)
SELECT 'Government Road Utility Upgrade', 'Government Projects', 'Siddipet, Telangana',
       'Public infrastructure coordination with transparent stage approvals and handover documentation.',
       100, 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80', 'Completed'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'Government Road Utility Upgrade');

INSERT INTO inquiries (name, email, phone, message, source, status)
SELECT 'Sample Client', 'client@example.com', '+91 90000 00000',
       'We need a monitored civil construction estimate for a commercial site.',
       'SQL Seed', 'New'
WHERE NOT EXISTS (SELECT 1 FROM inquiries WHERE email = 'client@example.com');
