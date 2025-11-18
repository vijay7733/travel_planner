const app = require('./app');
const connectDB = require('./config/db');

connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  
  // Show system status
  const hasGoogleKey = !!process.env.GOOGLE_PLACES_API_KEY;
  const hasRazorpayKey = !!process.env.RAZORPAY_KEY_ID;
  const useMockData = process.env.USE_MOCK_DATA === 'true';
  
  console.log('📊 System Status:');
  console.log(`   Google Places API: ${hasGoogleKey ? '✅ Connected' : '❌ Not configured'}`);
  console.log(`   Razorpay Payment: ${hasRazorpayKey ? '✅ Connected' : '⚠️ Mock mode'}`);
  console.log(`   Mock Data Mode: ${useMockData ? '🔄 Enabled' : '❌ Disabled'}`);
  console.log('');
});