const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const app = express();
const swaggerUi = require("swagger-ui-express");

const PORT = process.env.PORT;

const AuthRoutes = require("./src/routes/auth.routes");
const swaggerSpec = require("./src/config/swagger");
const ConnectDB = require("./src/config/db");

ConnectDB();

console.log("autosave test");
console.log("swaggerSpec", swaggerSpec.paths);


app.use(express.json());

app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swaggerSpec));

app.use("/api/v1/auth", AuthRoutes);




app.listen(PORT,()=> {
    console.log(`server is running on port: ${PORT}`)
})