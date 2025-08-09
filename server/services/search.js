const fetch = require('node-fetch');

async function googleSearch(query) {
    const url = `https://www.googleapis.com/customsearch/v1?q=${encodeURIComponent(query)}&key=${process.env.GOOGLE_KEY}&cx=${process.env.GOOGLE_CX}`;
    const res = await fetch(url);
    return res.json();
}

module.exports = googleSearch;
