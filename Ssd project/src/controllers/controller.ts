import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import validator from "validator";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import dns from "dns/promises";
import { v4 as uuidv4 } from "uuid";

const users: any[] = [];

const reservedUsernames = ["admin", "root", "system", "support"];

export const register = async (req: Request, res: Response) => {
  try {
    const { fullName, username, password, email, phone } = req.body;

    
    if (!fullName || !username || !password || !email || !phone) {
      return res.status(400).json({ error: "All fields are required" });
    }

    
    if (fullName.length < 3 || fullName.length > 100) {
      return res.status(400).json({
        error: "Full name must be between 3 and 100 characters"
      });
    }

    const htmlRegex = /<[^>]*>/g;
    if (htmlRegex.test(fullName)) {
      return res.status(400).json({
        error: "Full name must not contain HTML/script tags"
      });
    }

    
    if (username.length <= 3) {
      return res.status(400).json({
        error: "Username must be longer than 3 characters"
      });
    }

    if (!/^[a-zA-Z0-9]+$/.test(username)) {
      return res.status(400).json({
        error: "Username must be alphanumeric only"
      });
    }

    if (reservedUsernames.includes(username.toLowerCase())) {
      return res.status(400).json({
        error: "Username is reserved"
      });
    }

    if (users.find(u => u.username === username)) {
      return res.status(409).json({
        error: "Username already exists"
      });
    }

    
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        error:
          "Password must include uppercase, lowercase, number and special character"
      });
    }

    
    const commonPasswords = ["password", "12345678"];
    if (commonPasswords.includes(password.toLowerCase())) {
      return res.status(400).json({
        error: "Password is too common"
      });
    }

    
    if (!validator.isEmail(email)) {
      return res.status(400).json({
        error: "Invalid email format"
      });
    }

    if (users.find(u => u.email === email)) {
      return res.status(409).json({
        error: "Email already exists"
      });
    }

    
    const domain = email.split("@")[1];
    try {
      const mxRecords = await dns.resolveMx(domain);
      if (!mxRecords || mxRecords.length === 0) {
        return res.status(400).json({
          error: "Invalid email domain"
        });
      }
    } catch {
      return res.status(400).json({
        error: "Email domain does not exist"
      });
    }

    
    const phoneNumber = parsePhoneNumberFromString(phone);
    if (!phoneNumber || !phoneNumber.isValid()) {
      return res.status(400).json({
        error: "Invalid phone number"
      });
    }

    if (users.find(u => u.phone === phone)) {
      return res.status(409).json({
        error: "Phone already exists"
      });
    }

    
    const hashedPassword = await bcrypt.hash(password, 10);

    
    const verificationToken = uuidv4();
    const tokenExpiry = Date.now() + 15 * 60 * 1000;


    const newUser = {
      fullName,
      username,
      email,
      phone,
      password: hashedPassword,
      verified: false,
      blocked: false,
      verificationToken,
      tokenExpiry
    };

    users.push(newUser);

    
    

    return res.status(201).json({
      message: "User registered successfully."
    });

  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
};


export const login = async (req: Request, res: Response) => {
  const { username, email, password } = req.body;

  if ((!username && !email) || !password) {
    return res.status(400).json({
      error: "Username or email and password are required"
    });
  }

  if (username && email) {
    return res.status(400).json({
      error: "Provide either username or email, not both"
    });
  }

  
  const user = username
    ? users.find(u => u.username === username)
    : users.find(u => u.email === email);

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({ error: "Invalid credentials" });
  }


  if (!user.verified) {
    return res.status(403).json({ error: "Email not verified" });
  }

  if (user.blocked) {
    return res.status(403).json({ error: "Account is blocked" });
  }

  return res.status(200).json({ message: "Login successful" });
};