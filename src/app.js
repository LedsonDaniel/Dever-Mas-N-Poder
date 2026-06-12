const express = require('express');

const app = express();

app.get("/", (req, res) => {
    res.json({ message: "ola World of wracrafty!" 

    });
});

app.listen(3000, () => {
    console.log("Servidor iniciado");

});