const fetch = require('node-fetch');

exports.getStores = async (req, res) => {
  try {
    const GITHUB_RAW_URL = 'https://raw.githubusercontent.com/<user>/<repo>/main/stores_list.json';

    const response = await fetch(GITHUB_RAW_URL, {
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch stores data: ${response.status} ${response.statusText}`);
    }

    const data = await response.text();

    res.set('Access-Control-Allow-Origin', '*');
    res.set('Content-Type', 'application/json; charset=utf-8');
    res.status(200).send(data);
  } catch (error) {
    console.error('[getStores] error', error);
    res.set('Access-Control-Allow-Origin', '*');
    res.status(502).json({ message: 'Failed to fetch stores data', error: error.message });
  }
};
