import express from 'express';
import { analyzeWebsite } from '../services/claudeService.js';

const router = express.Router();

router.post('/analyze', async (req, res) => {
  try {
    const { html, css, analysisType = 'comprehensive' } = req.body;

    if (!html && !css) {
      return res.status(400).json({
        error: 'Please provide HTML or CSS code to analyze'
      });
    }

    const suggestions = await analyzeWebsite({ html, css, analysisType });

    res.json({
      success: true,
      suggestions,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({
      error: 'Failed to analyze code',
      message: error.message
    });
  }
});

export default router;
