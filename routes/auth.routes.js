const express = require('express');
const multer = require('multer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { registerSchema, loginSchema } = require('../validators/auth.schema');
const auth = require('../middleware/auth');

const router = express.Router();
const users = []; // In-memory storage
const refreshTokens = [];

const upload = multer({ dest: 'src/uploads' });

router.post('/register', (req, res) => {
  const data = registerSchema.parse(req.body);
  const hashed = bcrypt.hashSync(data.password, 10);

  users.push({ email: data.email, password: hashed });
  res.status(201).json({ message: 'User registered' });
});

router.post('/login', (req, res) => {
  const data = loginSchema.parse(req.body);
  const user = users.find((u) => u.email === data.email);

  if (!user || !bcrypt.compareSync(data.password, user.password)) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign({ email: user.email }, 'SECRET_KEY', {
    expiresIn: '15m',
  });

  res.json({ token });
});

router.get('/me', auth, (req, res) => {
  res.json({ user: req.user });
});

router.post('/upload-avatar', auth, upload.single('avatar'), (req, res) => {
  res.json({ file: req.file.filename });
});

router.post('/refresh', (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshTokens.includes(refreshToken)) {
    return res.sendStatus(403);
  }

  const payload = jwt.verify(refreshToken, 'REFRESH_SECRET');
  const newAccessToken = jwt.sign({ email: payload.email }, 'SECRET_KEY', {
    expiresIn: '15m',
  });

  res.json({ accessToken: newAccessToken });
});

module.exports = router;
