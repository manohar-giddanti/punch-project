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

async function ConnectPUnchMango() {
    await client.connect() ; 
    db = client.db("testdb") ; 
    punchdata = db.collection("punchdata") ;  
}  

app.post('/add-punch', async (req, res) => { 
  try {
    const { status, date } = req.body;
    await punchdata.insertOne({ status, date });
    res.send({ status: "success", message: "Data Stored Successfully" });
  } catch (err) {
    res.status(500).send({ status: "error", message: err.message }); 
  }
});

app.get('/get-punch', async (req, res) => { 
  try {
    const result = await punchdata.find().toArray();  
    res.send(result);
  } catch (err) {
    res.status(500).send({ status: "error", message: err.message }); 
  }
});  
 

ConnectPUnchMango().then(() => {
  app.listen(3000, () => {
    console.log("🚀 Server running at http://localhost:3000");
  });
});  

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));