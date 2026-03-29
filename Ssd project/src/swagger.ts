import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { Router } from "express";

const router = Router();

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "SSD Project API",
    version: "1.0.0",
    description: "API documentation for SSD Project",
  },
  servers: [
    {
      url: "http://localhost:3000/api",
    },
  ],
};

const options = {
  swaggerDefinition,
  // Only include route files where you added JSDoc comments
  apis: ["./src/routes/*.ts"],
};

const swaggerSpec = swaggerJSDoc(options);

// JSON endpoint
router.get("/docs.json", (_req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(swaggerSpec);
});

// Swagger UI endpoint
router.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default router;