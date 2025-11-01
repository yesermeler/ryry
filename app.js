const express = require('express');
const path = require('path');

// Créer une instance de l'application Express
const app = express();

// Servir les fichiers statiques (comme le HTML)
app.use(express.static(path.join(__dirname, 'public')));

// Route principale
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Démarrer le serveur
app.listen(3000, () => {
    console.log('Serveur démarré sur http://localhost:3000');
});
