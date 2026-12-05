const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

const PORT = process.env.PORT || 3000;

// El build del cliente ya genera un HTML por ruta, con metadatos y contenido (client/scripts/prerender.mjs)
const clientBuildPath = path.join(__dirname, '../client/dist');

app.get('/blog', (_, res) => {
    res.sendFile(path.join(clientBuildPath, 'blog.html'));
});

app.get('/en/blog', (_, res) => {
    res.sendFile(path.join(clientBuildPath, 'blog.en.html'));
});

app.use(express.static(clientBuildPath, { index: false, redirect: false }));

app.get('*', (req, res) => {
    const page = path.join(clientBuildPath, path.normalize(req.path), 'index.html');
    const exists = page.startsWith(clientBuildPath + path.sep) && fs.existsSync(page);
    res.sendFile(exists ? page : path.join(clientBuildPath, 'shell.html'));
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});
