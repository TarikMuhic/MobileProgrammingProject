
import { OpenAPIV3 } from "openapi-types";

export const openApiSpec: OpenAPIV3.Document = {
  openapi: "3.0.3",
  info: {
    title: "SSD2026 API",
    version: "1.0.0",
    description: "Authentication API for the SSD2026 project.",
  },
  servers: [
    { url: "http://localhost:3000/api", description: "Local development server" },
  ],
  tags: [
    { name: "Health", description: "Server liveness check" },
    { name: "Auth",   description: "Registration and login" },
  ],
  paths: { /* TODO */ },
};

