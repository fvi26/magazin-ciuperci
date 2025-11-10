// Test server simplu
const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Servire resurse statice
app.use('/resurse', express.static(path.join(__dirname, 'resurse')));

// Ruta de test
app.get('/', (req, res) => {
  console.log('Cerere primită pentru /');
  res.render('pagini/index', { 
    ip: req.ip, 
    titlu: "FungiShop - Test" 
  });
});

const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Server test rulează pe http://localhost:${PORT}`);
});
