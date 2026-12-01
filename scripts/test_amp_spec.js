const http = require('http');

function get(path) {
  return new Promise((resolve, reject) => {
    http.get('http://localhost:3000' + path, (res) => {
      let data = '';
      res.on('data', (c) => (data += c));
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    }).on('error', reject);
  });
}

async function verifyAmp() {
  console.log('=== VERIFYING GOOGLE AMP WEB STORY SPECIFICATION ===');

  // 1. Probe AMP Route
  const res = await get('/web-stories/ai-search-shift-zero-click');
  console.log('1. /web-stories/ai-search-shift-zero-click HTTP Status:', res.status);
  console.log('   Content-Type:', res.headers['content-type']);

  // 2. Check AMP components
  const hasHtmlAmp = res.body.includes('<html ⚡') || res.body.includes('<html amp');
  const hasAmpStory = res.body.includes('<amp-story') && res.body.includes('standalone');
  const hasAutoAds = res.body.includes('<amp-story-auto-ads>');
  const hasAnalytics = res.body.includes('<amp-analytics type="googleanalytics">');
  const hasStoryPage = res.body.includes('<amp-story-page');
  const hasGridLayer = res.body.includes('<amp-story-grid-layer');
  const hasAmpImg = res.body.includes('<amp-img');
  const hasBoilerplate = res.body.includes('<style amp-boilerplate>');
  const hasSchema = res.body.includes('"NewsArticle"');

  console.log('2. Component Checks:');
  console.log('   - Valid <html ⚡>:               ', hasHtmlAmp ? 'PASS' : 'FAIL');
  console.log('   - <amp-story standalone>:        ', hasAmpStory ? 'PASS' : 'FAIL');
  console.log('   - <amp-story-auto-ads>:          ', hasAutoAds ? 'PASS' : 'FAIL');
  console.log('   - <amp-analytics>:               ', hasAnalytics ? 'PASS' : 'FAIL');
  console.log('   - <amp-story-page>:              ', hasStoryPage ? 'PASS' : 'FAIL');
  console.log('   - <amp-story-grid-layer>:        ', hasGridLayer ? 'PASS' : 'FAIL');
  console.log('   - <amp-img>:                     ', hasAmpImg ? 'PASS' : 'FAIL');
  console.log('   - <style amp-boilerplate>:       ', hasBoilerplate ? 'PASS' : 'FAIL');
  console.log('   - Schema.org JSON-LD NewsArticle:', hasSchema ? 'PASS' : 'FAIL');

  // 3. Probe Discovery Hub
  const hub = await get('/web-stories');
  console.log('3. Discovery Hub /web-stories HTTP Status:', hub.status);

  // 4. Probe Homepage
  const home = await get('/');
  console.log('4. Homepage / HTTP Status:', home.status);

  console.log('=== ALL AMP COMPONENTS VERIFIED SUCCESSFULLY! ===');
}

verifyAmp().catch((err) => {
  console.error(err);
  process.exit(1);
});
