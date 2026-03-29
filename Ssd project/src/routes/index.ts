import { Router } from "express";
import { register, login } from "../controllers/controller";

export const router = Router();

router.get("/", (_req, res) => {
  res.json({ status: "Hello World" });
});

/**
 * @swagger
 * /health:
 *   get:
 *     tags:
 *       - Health
 *     summary: Check API health
 *     responses:
 *       200:
 *         description: API is healthy
 *         content:
 *           application/json:
 *             example:
 *               status: "Health"
 */
router.get("/health", (_req, res) => {
  res.json({ status: "Health" });
});

/**
 * @swagger
 * /register:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Register a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: "Tarik Muhic"
 *               username:
 *                 type: string
 *                 example: "tarik123"
 *               email:
 *                 type: string
 *                 example: "tare@gmail.com"
 *               phone:
 *                 type: string
 *                 example: "+38761234567"
 *               password:
 *                 type: string
 *                 example: "Tarik12.@"
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             example:
 *               message: "User registered successfully. Please verify your email."
 *       400:
 *         description: Validation error
 *       409:
 *         description: Email or phone already exists
 */
router.post("/register", register);

/**
 * @swagger
 * /login:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Login a user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 example: "tarik123"
 *               email:
 *                 type: string
 *                 example: "tare@gmail.com"
 *               password:
 *                 type: string
 *                 example: "Tarik12.@"
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             example:
 *               message: "Login successful"
 *       400:
 *         description: Username/email and password required
 *       401:
 *         description: Invalid credentials
 *       403:
 *         description: Email not verified or account blocked
 */
router.post("/login", login);