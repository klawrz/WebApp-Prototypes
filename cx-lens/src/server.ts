import express from 'express';
import cors from 'cors';
import { MerchantAnalyzer } from './analyzer/merchant-analyzer.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Analyze endpoint
app.get('/api/analyze', async (req, res) => {
  try {
    const { url } = req.query;

    if (!url || typeof url !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'URL parameter is required'
      });
    }

    console.log(`Analyzing: ${url}`);

    const analyzer = new MerchantAnalyzer();
    const result = await analyzer.analyze({ url });

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: result.error || 'Analysis failed'
      });
    }

    res.json(result);

  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    });
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀 Merchant Experience Lens API`);
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(`🔍 API endpoint: http://localhost:${PORT}/api/analyze?url=<store-url>\n`);
});
