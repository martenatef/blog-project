const express = require('express');
const router = express.Router();
const axios = require('axios');

/**
 * POST /proxy/request
 * Body: { request_url, method, headers, body }
 *
 * Accepts a request_url, optional method (GET/POST/PUT/DELETE),
 * optional headers, and optional body — forwards to the target,
 * returns the response back to the client.
 */
router.post('/request', async (req, res) => {
  const { request_url, method = 'GET', headers = {}, body = null } = req.body;

  // Validate
  if (!request_url) {
    return res.status(400).json({
      success: false,
      message: 'request_url is required'
    });
  }

  // Basic URL validation
  try {
    new URL(request_url);
  } catch {
    return res.status(400).json({
      success: false,
      message: 'request_url is not a valid URL'
    });
  }

  const allowedMethods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'];
  const upperMethod = method.toUpperCase();
  if (!allowedMethods.includes(upperMethod)) {
    return res.status(400).json({
      success: false,
      message: `method must be one of: ${allowedMethods.join(', ')}`
    });
  }

  try {
    const startTime = Date.now();

    const axiosConfig = {
      method: upperMethod,
      url: request_url,
      headers: {
        'User-Agent': 'ProxyServer/1.0',
        ...headers
      },
      timeout: 10000, // 10 seconds
      validateStatus: null // Don't throw on any HTTP status
    };

    // Attach body for methods that support it
    if (body && ['POST', 'PUT', 'PATCH'].includes(upperMethod)) {
      axiosConfig.data = body;
    }

    const response = await axios(axiosConfig);
    const duration = Date.now() - startTime;

    res.json({
      success: true,
      proxy: {
        request_url,
        method: upperMethod,
        duration_ms: duration
      },
      response: {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        data: response.data
      }
    });

  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      return res.status(502).json({
        success: false,
        message: 'Connection refused — target server is unreachable',
        error: error.message
      });
    }
    if (error.code === 'ETIMEDOUT' || error.code === 'ECONNABORTED') {
      return res.status(504).json({
        success: false,
        message: 'Request timed out',
        error: error.message
      });
    }
    res.status(500).json({
      success: false,
      message: 'Proxy request failed',
      error: error.message
    });
  }
});

module.exports = router;
