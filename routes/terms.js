import express from 'express';
import TermsContent from '../models/TermsContent.js';

const router = express.Router();

// Get all terms content
router.get('/', async (req, res) => {
  try {
    const terms = await TermsContent.findAll({
      where: { is_active: true },
      order: [['order', 'ASC']]
    });
    res.json({ success: true, data: terms });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error fetching terms content' });
  }
});

// Get terms content by section
router.get('/:section', async (req, res) => {
  try {
    const { section } = req.params;
    const terms = await TermsContent.findOne({
      where: { section, is_active: true }
    });
    if (!terms) return res.status(404).json({ success: false, message: 'Terms section not found' });
    res.json({ success: true, data: terms });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error fetching terms section' });
  }
});

// Update terms content 
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const terms = await TermsContent.findByPk(id);
    if (!terms) return res.status(404).json({ success: false, message: 'Terms content not found' });
    await terms.update(updateData);
    res.json({ success: true, data: terms });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error updating terms content' });
  }
});

export default router;




