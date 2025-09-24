const http = require('http');
const url = require('url');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
  // Parse the URL and query parameters
  const query = url.parse(req.url, true).query;
  const num1 = Number(query.num1);
  const num2 = Number(query.num2);

  // Calculate sum
  const sum = num1 + num2;

  // Send response
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  if (!isNaN(sum)) {
    res.end(`The sum of ${num1} and ${num2} is ${sum}`);
  } else {
    res.end('Please provide numbers in the URL, e.g., /?num1=5&num2=10');
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://127.0.0.1:3000/?num1=15&num2=20
`);
});

// mongodb://localhost:27017/