#!/usr/bin/env node

// iss - ISS location tracker
// Usage: iss

const https = require('https');

function fetchISS() {
  return new Promise((resolve, reject) => {
    https.get('https://api.wheretheiss.at/v1/satellites/25544', (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

async function main() {
  try {
    const iss = await fetchISS();
    console.log('\n🛰️ ISS Location\n');
    console.log(`  Latitude:  ${iss.latitude.toFixed(4)}`);
    console.log(`  Longitude: ${iss.longitude.toFixed(4)}`);
    console.log(`  Altitude:  ${iss.altitude.toFixed(1)} km`);
    console.log(`  Velocity:  ${iss.velocity.toFixed(0)} km/h`);
    console.log(`  Visibility: ${iss.visibility}`);
    console.log('');
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

main();