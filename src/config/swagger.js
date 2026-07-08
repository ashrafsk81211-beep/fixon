const swaggerJsDocs = require("swagger-jsdoc");

const options = {
    definition : {
        openapi: "3.0.0",
        info: {
            title: "Users Mangement apis",
            version: "1.0.0",
            description: "user production ready apis"
        },
        servers: [
            {
                url: "http://localhost:3000/api/v1"
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            }
        }
    },
    apis: ["./src/routes/*.js"]
}

const swaggerSpec = swaggerJsDocs(options);

module.exports = swaggerSpec