const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

const db = mysql.createPool({
  host: 'localhost',
  user: 'root', 
  password: '', 
  database: 'cocktails_db',
  port: 3306
});

app.get('/cocktails', (req, res) => {
  const query = 'SELECT * FROM cocktails';
  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json(results);
  });
});

// Dodavanje koktela (Add)
app.post('/cocktails', (req, res) => {
  const { name, ingredients, preparation } = req.body;
  const query = 'INSERT INTO cocktails (name, ingredients, preparation) VALUES (?, ?, ?)';
  db.query(query, [name, ingredients, preparation], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json({ id: result.insertId, name, ingredients, preparation });
  });
});

// Uređivanje koktela (Update)
app.put('/cocktails/:id', (req, res) => {
  const { id } = req.params;
  const { name, ingredients, preparation } = req.body;
  const query = 'UPDATE cocktails SET name = ?, ingredients = ?, preparation = ? WHERE id = ?';

  // ID ide zadnji jer je zadnji upitnik u query-ju
  db.query(query, [name, ingredients, preparation, id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: err });
    }
    res.json({ message: "Uspješno ažurirano" });
  });
});

// Brisanje koktela (Delete)
app.delete('/cocktails/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM cocktails WHERE id = ?';
  db.query(query, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json({ message: 'Cocktail deleted' });
  });
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
