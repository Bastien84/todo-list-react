const express = require("express");
const cors = require("cors");
const fs = require("fs");
const app = express();
const port = 4000;

app.use(
  cors({
    origin: "http://localhost:3000", // Autorise les appels du frontend
  })
);

app.use(express.json()); // lire le corps JSON d’une requête POST

app
  .route("/tasks")
  .get((req, res, next) => {
    fs.readFile("tasks.json", "utf8", (err, data) => {
      if (err) {
        console.error("Erreur lors de la lecture du fichier :", err);
        return res.status(500).json({ error: "Erreur serveur" });
      }

      // Convertir la chaîne JSON en objet JS
      const jsonData = JSON.parse(data);
      res.json(jsonData);
    });
  })
  .post((req, res, next) => {
    const newTaskList = req.body;

    if (!newTaskList) {
      return res.status(400).json({ error: "Aucune donnée reçue" });
    }

    fs.writeFile("tasks.json", JSON.stringify(newTaskList, null, 2), (err) => {
      if (err) throw err;
      res.status(201).json({ message: "OK" });
    });
  });

app.listen(port, () => {
  console.log(`Serveur lancé sur le port ${port}`);
});
