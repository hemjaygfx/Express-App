const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Configure Express to use EJS templates from the views directory.
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Expose the public folder so static assets like CSS are served automatically.
app.use(express.static(path.join(__dirname, 'public')));

// Middleware to reject requests outside normal working hours.
function workingHoursMiddleware(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (!isWeekday || !isWorkingHour) {
    // Render a closed page instead of serving the requested route.
    return res.status(503).render('closed', {
      title: 'Closed',
      message: 'We are only available Monday through Friday from 9:00 to 17:00.',
    });
  }

  next();
}

// Apply the working hours middleware before any defined route handlers.
app.use(workingHoursMiddleware);

// Render the home page.
app.get('/', (req, res) => {
  res.render('home', {
    title: 'Home',
    activePage: 'home',
  });
});

// Render the Our Services page.
app.get('/services', (req, res) => {
  res.render('services', {
    title: 'Our Services',
    activePage: 'services',
  });
});

// Render the Contact us page.
app.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Contact us',
    activePage: 'contact',
  });
});

// Catch-all route for any URL that does not match the above routes.
app.use((req, res) => {
  res.status(404).render('notfound', {
    title: 'Page Not Found',
    path: req.originalUrl,
  });
});

// Start the Express server on the configured port.
app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
