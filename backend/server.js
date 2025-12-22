const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");
require("dotenv").config();

const authRoutes = require("./src/routes/authRoutes");
const popupRoutes = require("./src/routes/popupRoutes");
const downloadRoutes = require("./src/routes/downloadRoutes");
const blogRoutes = require("./src/routes/blogRoutes");
const publicRoutes = require("./src/routes/publicRoutes");
const dashboardRoutes = require("./src/routes/dashboardRoutes");

const messageRoutes = require("./src/routes/messageRoutes");
const claimRoutes = require("./src/routes/claimRoutes");

const authMiddleware = require("./src/middleware/authMiddleware");
// Add after other routes
const emailStatusRoutes = require("./src/routes/emailStatusRoutes");

const app = express();

// Set NODE_ENV if not set
if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = 'development';
}

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "http:"],
      connectSrc: ["'self'", "http://localhost:5000", "http://localhost:5173"],
      frameAncestors: ["'none'"],
      baseUri: ["'self'"],
      formAction: ["'self'"]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  },
  crossOriginResourcePolicy: { policy: "cross-origin" },
  crossOriginEmbedderPolicy: false
}));

app.use(morgan('combined'));

// CORS configuration - CRITICAL FOR COOKIES
// In server.js
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: false,
}));

// Middleware for parsing requests
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static files (for popup images)
app.use('/uploads', express.static(path.join(__dirname, 'uploads'), {
  setHeaders: (res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=3600');
  }
}));

// Public routes (no auth)
app.use("/api/auth", authRoutes);
app.use("/api/", publicRoutes);        // ✅ Public blog routes

app.use("/api",messageRoutes);
app.use("/api",claimRoutes);
app.use("/api/email", emailStatusRoutes);
// Protected routes (with auth)
app.use("/api/popup", authMiddleware, popupRoutes); // ✅ Only once, with auth
app.use("/api/download/", authMiddleware, downloadRoutes); // ✅ Different path for admin
app.use("/api/admin/blog", authMiddleware, blogRoutes); // ✅ Admin blog routes
app.use("/api/dashboard",authMiddleware,dashboardRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.send("MicroInsurance Backend API - Secure & VAPT Compliant");
});

// Error handling middleware
app.use((err, req, res) => {
  console.error(`[${new Date().toISOString()}] ${err.stack}`);
  
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }
  
  res.status(500).json({ 
    error: process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : err.message 
  });
});

// 404 handler
app.use('/*path', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend running on port ${PORT} in ${process.env.NODE_ENV} mode`);
});