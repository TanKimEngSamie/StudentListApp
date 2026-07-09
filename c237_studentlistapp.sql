CREATE DATABASE c237_studentlistapp;

USE c237_studentlistapp;

CREATE TABLE student (
    studentId INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    dob DATE NOT NULL,
    contact VARCHAR(10) NOT NULL,
    image VARCHAR(1000)
);

INSERT INTO student (name, dob, contact, image)
VALUES
(
'John Edward',
'2007-05-08',
'98765432',
'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200'
),
(
'Mary Thomson',
'2006-02-06',
'98765678',
'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200'
),
(
'Benny Teo',
'2006-08-18',
'98789879',
'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200'
);

SELECT * FROM student;



