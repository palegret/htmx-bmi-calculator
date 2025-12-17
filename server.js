import express from 'express';

const app = express();

// Set static folder
app.use(express.static('public'));

app.post('/calculate', (req, res) => {
  // Note: we can get data from the body with `req.body` because we added the 
  // `express.urlencoded` and `express.json` middlewares:
  console.log('Received data:', req.body);
  const height = parseFloat(req.body.height);
  const weight = parseFloat(req.body.weight);
  const bmi = weight/(height * height); 

  res.send(`
    <p>Height of ${height} &amp; Weight of ${weight} gives you BMI of ${bmi.toFixed(2)}</p>
  `); 
})

// The following two statements are middleware. They are used for getting raw
// data from JSON API clients and form bodies.

// Parse URL-encoded bodies (as sent by HTML forms)
app.use(express.urlencoded({ extended: true }));

// Parse JSON bodies (as sent by API clients)
app.use(express.json());

// Start the server
app.listen (3000, () => {
  console.log('Server listening on port 3000...');
});

