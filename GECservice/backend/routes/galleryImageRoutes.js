// const express = require('express');
// const router = express.Router();
// const GalleryImage = require('../models/GalleryImage');

// // ✅ Add Image
// router.post('/', async (req, res) => {
//   try {
//     const { url, year } = req.body;

//     if (!url || !year) {
//       return res.status(400).json({ message: 'URL and year are required' });
//     }

//     const image = new GalleryImage({
//       imageUrl: url, // ✅ match schema
//       year: Number(year),
//     });

//     await image.save();
//     res.status(201).json(image);
//   } catch (err) {
//     console.error('Error saving image:', err);
//     res.status(500).json({ message: 'Error saving image' });
//   }
// });

// // ✅ Get All Images
// router.get('/', async (req, res) => {
//   try {
//     const images = await GalleryImage.find().sort({ createdAt: -1 });
//     res.json(images);
//   } catch (err) {
//     console.error('Error fetching images:', err);
//     res.status(500).json({ message: 'Error fetching gallery images' });
//   }
// });

// // ✅ Delete Image
// router.delete('/:id', async (req, res) => {
//   try {
//     await GalleryImage.findByIdAndDelete(req.params.id);
//     res.json({ message: 'Image deleted successfully' });
//   } catch (err) {
//     console.error('Error deleting image:', err);
//     res.status(500).json({ message: 'Error deleting image' });
//   }
// });

// module.exports = router;








// const express = require('express');
// const router = express.Router();
// const GalleryImage = require('../models/GalleryImage');

// // ✅ Add Image
// router.post('/', async (req, res) => {
//   try {
//     let { url, year } = req.body;

//     if (!url || !year) {
//       return res.status(400).json({ message: 'URL and year are required' });
//     }

//     // ✅ Auto-convert Google Drive link to thumbnail format
//     if (url.includes("drive.google.com")) {
//       const match = url.match(/[-\w]{25,}/); // extract file ID from Google Drive link
//       if (match) {
//         const fileId = match[0];
//         url = `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`;
//       }
//     }

//     const image = new GalleryImage({
//       imageUrl: url, // ✅ match schema
//       year: Number(year),
//     });

//     await image.save();
//     res.status(201).json(image);
//   } catch (err) {
//     console.error('Error saving image:', err);
//     res.status(500).json({ message: 'Error saving image' });
//   }
// });

// // ✅ Get All Images
// router.get('/', async (req, res) => {
//   try {
//     const images = await GalleryImage.find().sort({ createdAt: -1 });
//     res.json(images);
//   } catch (err) {
//     console.error('Error fetching images:', err);
//     res.status(500).json({ message: 'Error fetching gallery images' });
//   }
// });

// // ✅ Delete Image
// router.delete('/:id', async (req, res) => {
//   try {
//     await GalleryImage.findByIdAndDelete(req.params.id);
//     res.json({ message: 'Image deleted successfully' });
//   } catch (err) {
//     console.error('Error deleting image:', err);
//     res.status(500).json({ message: 'Error deleting image' });
//   }
// });

// module.exports = router;





const express = require('express');
const router = express.Router();
const GalleryImage = require('../models/GalleryImage');

// ✅ Add Image
router.post('/', async (req, res) => {
  try {
    let { url, year } = req.body;

    if (!url || !year) {
      return res.status(400).json({ message: 'URL and year are required' });
    }

    // ✅ Handle year values
    const currentYear = new Date().getFullYear();
    if (year === "current") {
      year = currentYear;
    } else if (year === "previous") {
      year = currentYear - 1;
    } else {
      year = Number(year);
    }

    // ✅ Auto-convert Google Drive link to thumbnail format
    if (url.includes("drive.google.com")) {
      const match = url.match(/[-\w]{25,}/); // extract file ID from Google Drive link
      if (match) {
        const fileId = match[0];
        url = `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`;
      }
    }

    const image = new GalleryImage({
      imageUrl: url, // ✅ match schema
      year,
    });

    await image.save();
    res.status(201).json(image);
  } catch (err) {
    console.error('Error saving image:', err);
    res.status(500).json({ message: 'Error saving image' });
  }
});

// ✅ Get All Images
router.get('/', async (req, res) => {
  try {
    const images = await GalleryImage.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (err) {
    console.error('Error fetching images:', err);
    res.status(500).json({ message: 'Error fetching gallery images' });
  }
});

// ✅ Delete Image
router.delete('/:id', async (req, res) => {
  try {
    await GalleryImage.findByIdAndDelete(req.params.id);
    res.json({ message: 'Image deleted successfully' });
  } catch (err) {
    console.error('Error deleting image:', err);
    res.status(500).json({ message: 'Error deleting image' });
  }
});

module.exports = router;
