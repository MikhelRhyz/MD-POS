import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;
const __dirname = dirname(fileURLToPath(import.meta.url));

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(express.json());

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.post("/api/active-tab", (req, res) => {
  const { activeTab } = req.body;
  console.log("Server received activeTab:", activeTab);
  res.json({ ok: true, activeTab });
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
