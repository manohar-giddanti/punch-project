const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors'); // Allow frontend to connect

const app = express();
app.use(cors());
app.use(express.json()); // Parse JSON bodies

const url = "mongodb+srv://Manohar:%4020021122@cluster0.yextmwt.mongodb.net/?retryWrites=true&w=majority";
const client = new MongoClient(url);

let db;
let users;

async function connectMongo() {
  await client.connect();
  db = client.db("testdb");
  users = db.collection("users");
  console.log("✅ MongoDB Connected");
}

app.post('/add-user', async (req, res) => {
  try {
    const { name, age } = req.body;
    await users.insertOne({ name, age });
    res.send({ status: "success", message: "User added!" });
  } catch (err) {
    res.status(500).send({ status: "error", message: err.message });
  }
});

app.get('/get-users', async (req, res) => {
  try {
    const result = await users.find().toArray();
    res.send(result);
  } catch (err) {
    res.status(500).send({ status: "error", message: err.message });
  }
});

connectMongo().then(() => {
  app.listen(3000, () => {
    console.log("🚀 Server running at http://localhost:3000");
  });
});
