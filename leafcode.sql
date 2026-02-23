CREATE TABLE tutors (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  avatar VARCHAR(255),
  bio TEXT
);
CREATE TABLE courses (
  id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  price INTEGER,
  level VARCHAR(50),
  thumbnail VARCHAR(255),
  tutor_id INTEGER REFERENCES tutors(id)
);


INSERT INTO tutors (name, avatar, bio) VALUES
('Abhishek', '/images/tutors/Abhishek_AI.png',
 'AI & SQL instructor focused on practical skills and real-world applications.'),
('Bhuvaneshwar', '/images/tutors/Bhuvaneshwar_AI.jpg',
 'Passionate AI mentor simplifying deep learning and neural networks.'),
('Charan', '/images/tutors/Charan_py.jpg',
 'Python developer teaching clean coding and automation.'),
('Dhananjai', '/images/tutors/Dhananjai_java.jpg',
 'Java instructor building strong fundamentals and backend skills.'),
('Mosh', '/images/tutors/Mosh_java.png',
 'Software engineer known for clear, beginner-friendly Java explanations.'),
('Naveen', '/images/tutors/Naveen_SQL.png',
 'SQL & database tuning mentor for aspiring data professionals.'),
('Shraddha', '/images/tutors/shraddha_fullStack.png',
 'Full stack developer teaching modern web apps and APIs.'),
('Striver', '/images/tutors/striver_py.png',
 'Problem-solving & Python mentor focusing on logic and DSA.'),
('Vamsi', '/images/tutors/Vamsi_FullStack.jpg',
 'Full stack instructor covering frontend, backend, and deployment.');


INSERT INTO courses
(title, description, price, level, thumbnail, tutor_id)
VALUES
('Artificial Intelligence Fundamentals',
 'Understand core AI concepts, ML basics, and real-world applications.',
 1999, 'Beginner', '/images/tutors/Abhishek_AI.png', 1),
('SQL Mastery',
 'Master SQL queries, joins, aggregations, and performance tuning.',
 1499, 'Intermediate', '/images/tutors/Abhishek_SQL.jpg', 1),
('Deep Learning Bootcamp',
 'Dive into neural networks, training models, and AI systems.',
 2499, 'Advanced', '/images/tutors/Bhuvaneshwar_AI.jpg', 2),
('Python for Beginners',
 'Learn Python programming from scratch with practical exercises.',
 999, 'Beginner', '/images/tutors/Charan_py.jpg', 3),
('Java Programming Masterclass',
 'Build strong Java fundamentals, OOP concepts, and backend logic.',
 1799, 'Intermediate', '/images/tutors/Dhananjai_java.jpg', 4),
('Java Basics',
 'Step-by-step Java for absolute beginners.',
 899, 'Beginner', '/images/tutors/Mosh_java.png', 5),
('Advanced SQL Queries',
 'Complex joins, window functions, and optimization techniques.',
 1899, 'Advanced', '/images/tutors/Naveen_SQL.png', 6),
('Full Stack Development',
 'Frontend + Backend + Database + Deployment.',
 2999, 'Advanced', '/images/tutors/shraddha_fullStack.png', 7),
('Python Problem Solving',
 'Logic building, DSA basics, and coding techniques.',
 1299, 'Intermediate', '/images/tutors/striver_py.png', 8),
('Modern Web Development',
 'Full stack apps using modern tools and frameworks.',
 2799, 'Advanced', '/images/tutors/Vamsi_FullStack.jpg', 9);

 select * from tutors;

select * from courses;




INSERT INTO courses
(title, description, price, level, thumbnail, tutor_id)
VALUES
('SQL for Developers',
 'Learn practical SQL for real-world applications, joins, indexing, and query optimization.',
 1699, 'Intermediate', '/images/tutors/Charan_SQL.jpg', 3),
('Advanced AI & LLM Systems',
 'Deep dive into modern AI, LLM architecture, prompt engineering, and deployment strategies.',
 2999, 'Advanced', '/images/tutors/Dhananjai_AI.jpg', 4),
('Java Backend Development',
 'Build scalable backend systems using Java, APIs, and best practices.',
 1999, 'Intermediate', '/images/tutors/Vamsi_Java.jpg', 9),
('Modern UI Design',
 'Master UI principles, layouts, components, and responsive design techniques.',
 1499, 'Beginner', '/images/tutors/Bhuvaneshwar_UI.jpg', 2);


SELECT id, name FROM tutors;
SELECT id, title, tutor_id FROM courses;


SELECT id, title FROM courses ORDER BY id;

UPDATE courses 
SET thumbnail = '/images/tutors/Charan_SQL.png'
WHERE title = 'SQL for Developers';

UPDATE courses 
SET thumbnail = '/images/tutors/Dhananjai_AI.png'
WHERE title = 'Advanced AI & LLM Systems';

UPDATE courses 
SET thumbnail = '/images/tutors/Vamsi_Java.png'
WHERE title = 'Java Backend Development';

UPDATE courses 
SET thumbnail = '/images/tutors/Bhuvaneshwar_UI.png'
WHERE title = 'Modern UI Design';

ALTER TABLE courses
ADD COLUMN category VARCHAR(50);


UPDATE courses SET category = 'Java' WHERE title ILIKE '%java%';
UPDATE courses SET category = 'Python' WHERE title ILIKE '%python%';
UPDATE courses SET category = 'SQL' WHERE title ILIKE '%sql%';
UPDATE courses SET category = 'AI' WHERE title ILIKE '%ai%';
UPDATE courses SET category = 'Web Dev' WHERE title ILIKE '%web%';


SELECT id, title, category FROM courses;

UPDATE courses
SET category = 'AI'
WHERE category IS NULL
AND title ILIKE '%intelligence%';

UPDATE courses
SET category = 'AI'
WHERE category IS NULL
AND title ILIKE '%learning%';

UPDATE courses
SET category = 'Web Dev'
WHERE category IS NULL
AND title ILIKE '%full stack%';

UPDATE courses
SET category = 'Web Dev'
WHERE category IS NULL
AND title ILIKE '%ui%';

ALTER TABLE courses
ALTER COLUMN category SET NOT NULL;




