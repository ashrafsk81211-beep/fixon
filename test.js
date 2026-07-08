const mongoose = require("mongoose");

const uri =
  "mongodb+srv://fixon_admin:StrongPassword@fixon-cluster.zkxyi0r.mongodb.net/fixon_dev?retryWrites=true&w=majority&appName=fixon-cluster";

mongoose
  .connect(uri)
  .then(() => {
    console.log("Connected");
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });