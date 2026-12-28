const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const STRIPS_DIR = path.join(__dirname, 'saved-strips');
const METADATA_FILE = path.join(DATA_DIR, 'strips.json');

// Ensure storage directories exist
for (const dir of [DATA_DIR, STRIPS_DIR]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}
if (!fs.existsSync(METADATA_FILE)) {
  fs.writeFileSync(METADATA_FILE, JSON.stringify([], null, 2), 'utf8');
}

app.use(express.json({ limit: '25mb' }));
app.use(express.static(PUBLIC_DIR));
app.use('/saved-strips', express.static(STRIPS_DIR));

function readMetadata() {
  try {
    const raw = fs.readFileSync(METADATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeMetadata(items) {
  fs.writeFileSync(METADATA_FILE, JSON.stringify(items, null, 2), 'utf8');
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, app: 'Flashify Photobooth', time: new Date().toISOString() });
});

// List saved photo strips
app.get('/api/strips', (_req, res) => {
  const strips = readMetadata();
  res.json({ strips });
});

// Save a new 4-photo strip (base64 PNG)
app.post('/api/strips', (req, res) => {
  const { imageData, templateId, templateName, caption, filter } = req.body || {};

  if (!imageData || typeof imageData !== 'string' || !imageData.startsWith('data:image/png;base64,')) {
    return res.status(400).json({ error: 'Valid PNG data URL is required.' });
  }

  const base64Body = imageData.replace(/^data:image\/png;base64,/, '');
  const id = `moodshot-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const filename = `${id}.png`;
  const filePath = path.join(STRIPS_DIR, filename);

  try {
    fs.writeFileSync(filePath, Buffer.from(base64Body, 'base64'));
    const entry = {
      id,
      filename,
      url: `/saved-strips/${filename}`,
      templateId: templateId || 'unknown',
      templateName: templateName || 'Custom Strip',
      caption: typeof caption === 'string' ? caption.slice(0, 60) : '',
      filter: filter || 'normal',
      createdAt: new Date().toISOString()
    };

    const strips = readMetadata();
    strips.unshift(entry);
    writeMetadata(strips.slice(0, 100));

    return res.status(201).json({ strip: entry });
  } catch (err) {
    console.error('Failed to save strip:', err);
    return res.status(500).json({ error: 'Could not save photo strip.' });
  }
});

// Delete a saved strip
app.delete('/api/strips/:id', (req, res) => {
  const { id } = req.params;
  const strips = readMetadata();
  const target = strips.find((item) => item.id === id);

  if (!target) {
    return res.status(404).json({ error: 'Strip not found.' });
  }

  const filePath = path.join(STRIPS_DIR, target.filename);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  const updated = strips.filter((item) => item.id !== id);
  writeMetadata(updated);
  return res.json({ deleted: id });
});

app.listen(PORT, () => {
  console.log(`Mood Shot Photobooth running at http://localhost:${PORT}`);
});
