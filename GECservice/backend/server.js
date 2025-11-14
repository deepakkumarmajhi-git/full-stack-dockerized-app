require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const announcementRoutes = require('./routes/announcementRoutes');
const resultRoutes = require('./routes/resultRoutes');
const galleryRoutes = require('./routes/galleryImageRoutes');


const Admin = require('./models/Admin');
const Announcement = require('./models/Announcement');
const Result = require('./models/Result');
const GalleryImage = require('./models/GalleryImage');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' })); // allow JSON bodies large enough for base64 if needed

// Middleware
app.use(cors());
app.use(express.json());

// Multer memory storage for uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    // accept jpg/png only
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image files are allowed!'), false);
    }
    cb(null, true);
  }
});

// Routes
app.use('/api/announcements', announcementRoutes);
app.use('/api/results', resultRoutes);
app.use('/api/gallery', galleryRoutes);

// Connect to MongoDB
const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('MONGODB_URI not set in environment. See .env file.');
  process.exit(1);
}

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

// ---------- AUTH Helpers ----------
function generateToken(admin) {
  const payload = { id: admin._id, email: admin.email, name: admin.name };
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '8h' });
}

async function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'] || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Unauthorized: token missing' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized: invalid token' });
  }
}

// ---------- Admin Routes ----------

// Login -> returns JWT
app.post('/api/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const admin = await Admin.findOne({ email: email.toLowerCase() });
    if (!admin) return res.status(401).json({ error: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, admin.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    const token = generateToken(admin);
    res.json({ token, admin: { email: admin.email, name: admin.name, id: admin._id } });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// (Optional) Create admin via API — protected in production or disabled after initial use.
// You can remove or comment this route if you prefer using createAdmin.js
app.post('/api/admin/register', authMiddleware, async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'name, email, password required' });

    const exists = await Admin.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(400).json({ error: 'Admin already exists' });

    const passwordHash = await bcrypt.hash(password, 10);
    const admin = new Admin({ name, email: email.toLowerCase(), passwordHash });
    await admin.save();
    res.status(201).json({ message: 'Admin created' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ---------- Announcements ----------
app.post('/api/announcements', authMiddleware, async (req, res) => {
  try {
    const { title, description, type, date, time, location } = req.body;
    if (!title || !description) return res.status(400).json({ error: 'title and description required' });

    const doc = new Announcement({
      title,
      description,
      type,
      date: date ? new Date(date) : undefined,
      time,
      location
    });
    await doc.save();
    res.status(201).json(doc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/announcements', async (req, res) => {
  try {
    const docs = await Announcement.find().sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ---------- Results ----------
app.post('/api/results', authMiddleware, async (req, res) => {
  try {
    const { participantName, event, position, score } = req.body;
    if (!participantName || !event) return res.status(400).json({ error: 'participantName and event required' });
    const doc = new Result({ participantName, event, position, score });
    await doc.save();
    res.status(201).json(doc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/results', async (req, res) => {
  try {
    const docs = await Result.find().sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ---------- Gallery: supports file upload OR imageUrl ----------
app.post('/api/gallery', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    // Accept either a file or an imageUrl in JSON/body
    const { title, year, imageUrl } = req.body;

    if (!req.file && !imageUrl) {
      return res.status(400).json({ error: 'Either upload an image file (image) or provide imageUrl in body' });
    }

    const item = new GalleryImage({
      title,
      year: year ? parseInt(year, 10) : undefined
    });

    if (req.file) {
      item.imageData = {
        data: req.file.buffer,
        contentType: req.file.mimetype
      };
      item.filename = req.file.originalname;
    } else if (imageUrl) {
      item.imageUrl = imageUrl;
    }

    await item.save();

    // send back item (do not return raw buffer in JSON)
    const response = {
      _id: item._id,
      title: item.title,
      year: item.year,
      filename: item.filename,
      imageUrl: item.imageUrl,
      createdAt: item.createdAt
    };

    res.status(201).json(response);
  } catch (err) {
    console.error('Gallery upload error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get gallery list (converted to data URLs for images stored in DB)
app.get('/api/gallery', async (req, res) => {
  try {
    const items = await GalleryImage.find().sort({ createdAt: -1 });
    const mapped = items.map(it => {
      const obj = {
        _id: it._id,
        title: it.title,
        year: it.year,
        filename: it.filename,
        imageUrl: it.imageUrl,
        createdAt: it.createdAt
      };
      if (it.imageData && it.imageData.data) {
        const base64 = it.imageData.data.toString('base64');
        obj.dataUri = `data:${it.imageData.contentType};base64,${base64}`;
      }
      return obj;
    });
    res.json(mapped);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// OPTIONAL: endpoint to serve raw image by id (content-type set)
app.get('/api/gallery/image/:id', async (req, res) => {
  try {
    const item = await GalleryImage.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });

    if (item.imageData && item.imageData.data) {
      res.set('Content-Type', item.imageData.contentType);
      return res.send(item.imageData.data);
    } else if (item.imageUrl) {
      return res.redirect(item.imageUrl);
    } else {
      return res.status(404).json({ error: 'No image available' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ---------- Start ----------
const PORT = process.env.PORT || 4000;
app.listen(PORT, "0.0.0.0", () => { //port docker binding
  console.log(`🚀 Server started on port ${PORT}`);
});
