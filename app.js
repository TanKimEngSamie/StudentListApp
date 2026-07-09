const express = require('express');
const mysql = require('mysql2');
const multer = require('multer');
const upload = multer({ dest: 'public/uploads/' });

const app = express();
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Kimanh@@1901',
    database: 'c237_studentlistapp'
});

connection.connect((err) => {
    if (err) console.log(err);
    else console.log('Connected to MySQL');
});

app.get('/', (req, res) => {
    connection.query('SELECT * FROM student', (error, results) => {
        if (error) res.send('Database Error');
        else res.render('index', { students: results });
    });
});

// FIX: Removed upload.single from here
app.get('/student', (req, res) => {
    res.render('addStudent');
});

app.post('/student', upload.single('image'), (req, res) => {
    if (!req.file) return res.send("Please upload an image file.");
    const { name, dob, contact } = req.body;
    const imagePath = `/uploads/${req.file.filename}`;
    const sql = `INSERT INTO student (name, dob, contact, image) VALUES (?, ?, ?, ?)`;
    connection.query(sql, [name, dob, contact, imagePath], (error) => {
        if (error) res.send('Error adding student');
        else res.redirect('/');
    });
});

// ADD THIS: This is the missing route that opens the edit page
app.get('/edit/:id', (req, res) => {
    const id = req.params.id;
    connection.query('SELECT * FROM student WHERE studentId = ?', [id], (err, results) => {
        if (err) res.send('Database Error');
        else res.render('editStudent', { student: results[0] });
    });
});

// KEEP ONLY THIS ONE: The correct edit save logic
app.post('/edit/:id', upload.single('image'), (req, res) => {
    const id = req.params.id;
    const { name, dob, contact } = req.body;

    connection.query('SELECT image FROM student WHERE studentId = ?', [id], (err, results) => {
        if (err) throw err;
        let imagePath = results[0].image; 
        if (req.file) {
            imagePath = `/uploads/${req.file.filename}`;
        }
        const sql = 'UPDATE student SET name=?, dob=?, contact=?, image=? WHERE studentId=?';
        connection.query(sql, [name, dob, contact, imagePath, id], (error) => {
            if (error) res.send('Error updating student');
            else res.redirect('/');
        });
    });
});

// Delete Student Route
app.post('/delete/:id', (req, res) => {
    const id = req.params.id;
    const sql = 'DELETE FROM student WHERE studentId = ?';
    
    connection.query(sql, [id], (err, result) => {
        if (err) {
            console.log(err);
            res.send('Error deleting student');
        } else {
            res.redirect('/');
        }
    });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});