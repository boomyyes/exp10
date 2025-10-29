const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('library.key'),
  cert: fs.readFileSync('library.crt')
};

const server = https.createServer(options, (req, res) => {
  res.statusCode = 200; // HTTP status code
  res.setHeader('Content-Type', 'text/html'); // Set content type to HTML

  // HTML content for the home page
  const homePage = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Library Management System</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f4f4f4;
        margin: 0;
        padding: 0;
        text-align: center;
      }
      header {
        background: #35424a;
        color: #ffffff;
        padding: 20px 0;
      }
      main {
        padding: 20px;
      }
      footer {
        background: #35424a;
        color: #ffffff;
        position: fixed;
        bottom: 0;
        width: 100%;
        padding: 10px 0;
      }
    </style>
  </head>
  <body>
    <header>
      <h1>Welcome to the Library Management System</h1>
    </header>
    <main>
      <p>SAMPLE HOMEPAGE TO DEMONSTRATE SSL CERTIFICATE</p>
    </main>
    <footer>
      <p>&copy; 2025 Library Management System</p>
    </footer>
  </body>
  </html>
  `;

  res.end(homePage); // Send the HTML content as a response
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server running at https://localhost:${PORT}/`);
});
