const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Contact = require("./models/Contact");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb+srv://selshenawy69_db_user:fEIUFHyC6r2psMpN@task1.fztfda4.mongodb.net/contactsDB"
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/api/contacts", async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
