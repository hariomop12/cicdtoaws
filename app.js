// app.js
const express = require('express');
const multer = require('multer');
const AWS = require('aws-sdk');
const app = express();

const s3 = new AWS.S3({ region: 'ap-south-1' });
const upload = multer({ storage: multer.memoryStorage() });

// File upload karo S3 mein
app.post('/upload', upload.single('file'), async (req, res) => {
  const params = {
    Bucket: 'hariomop1234',
    Key: req.file.originalname,
    Body: req.file.buffer,
  };
  await s3.upload(params).promise();
  res.json({ message: 'File uploaded!', filename: req.file.originalname });
});

// S3 se saari files list karo
app.get('/files', async (req, res) => {
  try {
    const data = await s3.listObjectsV2({
      Bucket: 'hariomop1234',
    }).promise();
    res.json((data.Contents || []).map(f => f.Key));
  } catch (err) {
    res.status(500).json({ error: err.code || err.message });
  }
});
app.listen(3001, () => console.log('Running on port 3001'));

