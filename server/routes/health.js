import express from 'express';
import axios from 'axios';

const router = express.Router();

/**
 * GET /api/health
 * Проверка состояния сервера и FlowiseAI
 */
router.get('/health', async (req, res) => {
  const health = {
    server: 'ok',
    timestamp: new Date().toISOString(),
    flowise: {
      configured: false,
      available: false,
      url: null,
      error: null
    }
  };

  // Проверка конфигурации FlowiseAI
  const baseUrl = process.env.FLOWISE_BASE_URL;
  const chatflowId = process.env.FLOWISE_CHATFLOW_ID;

  if (baseUrl && chatflowId) {
    health.flowise.configured = true;
    health.flowise.url = baseUrl;

    // Попытка проверить доступность FlowiseAI
    try {
      const testUrl = `${baseUrl}/api/v1/chatflows/${chatflowId}`;
      await axios.get(testUrl, { timeout: 5000 });
      health.flowise.available = true;
    } catch (error) {
      health.flowise.available = false;
      health.flowise.error = error.message;
    }
  }

  res.json(health);
});

/**
 * GET /api/config
 * Получение конфигурации (без секретов)
 */
router.get('/config', (req, res) => {
  res.json({
    flowiseConfigured: !!(process.env.FLOWISE_BASE_URL && process.env.FLOWISE_CHATFLOW_ID),
    flowiseUrl: process.env.FLOWISE_BASE_URL || null,
    hasApiKey: !!process.env.FLOWISE_API_KEY
  });
});

export default router;
