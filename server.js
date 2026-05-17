const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set up EJS view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware for parsing JSON and urlencoded form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static assets from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Mock database for Waitlist submissions (in-memory)
const waitlist = [];

// Main Route - Landing Page
app.get('/', (req, res) => {
  res.render('index', {
    pageTitle: 'EasyPG — Premium PG & Hostel Management Platform',
    metaDescription: 'Manage your PG properties, tenant hub, staff attendance, payroll, and maintenance complaints within a stunning, unified dashboard. Scale your Paying Guest operations today.'
  });
});

// Waitlist Signup API Route
app.post('/api/waitlist', (req, res) => {
  const { name, email, phone, propertyCount } = req.body;

  // Validation
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid name and email address.'
    });
  }

  // Save to in-memory list (can be integrated with Supabase/Database later)
  const entry = {
    name,
    email,
    phone: phone || 'Not provided',
    propertyCount: propertyCount || '1',
    timestamp: new Date()
  };

  waitlist.push(entry);
  console.log(`[Waitlist Signup] New Registrant:`, entry);

  res.status(200).json({
    success: true,
    message: `Thank you, ${name}! You've been successfully added to our priority waitlist. We'll contact you at ${email} with early access details.`
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`  EasyPG Landing Page Server is flying high! 🚀`);
  console.log(`  Access it locally: http://localhost:${PORT}`);
  console.log(`  Time context: ${new Date().toISOString()}`);
  console.log(`====================================================`);
});
