require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const itemsRouter = require('./routes/items');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// 🔧 Config
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/react_crud_db';

// ⚙️ Multiple allowed origins (Vite + CRA)
const allowedOrigins = [
  'http://localhost:5173', // Vite default port
  'http://localhost:3000', // Create React App default port
];

// 🗄️ Connect MongoDB
connectDB(MONGO_URI);

// 🧩 Middleware
app.use(express.json());
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (e.g. mobile apps or curl)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) === -1) {
        const msg = `🚫 The CORS policy for this site does not allow access from the specified Origin: ${origin}`;
        return callback(new Error(msg), false);
      }
      return callback(null, true);
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
  })
);

// ✅ Routes
app.get('/', (req, res) => res.send('✅ React CRUD Backend is running successfully!'));
app.use('/api/items', itemsRouter);

// 🧱 Error handler (last middleware)
app.use(errorHandler);

// 🚀 Start Server
app.listen(PORT, () => console.log(`✅ Server started on port ${PORT}`));
