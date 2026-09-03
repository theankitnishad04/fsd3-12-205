import http from "http";

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.write("<h1>Home Page</h1>");
    res.end(`
      <a href="/product">Product Page</a><br>
      <a href="/contact">Contact Us</a>
    `);
  } 
  else if (req.url === "/product") {
    res.end(`
      <h1>Iphone 17</h1>
      <h2>Price: 90000</h2>
      <h3>Discount: 30%</h3>
      <a href="/">Back to Home</a>
    `);
  } 
  else if (req.url === "/contact") {
    res.end(`
      <h1>Contact Us</h1>
      <p>Email: support@example.com</p>
      <a href="/">Back to Home</a>
    `);
  } 
  else {
    res.statusCode = 404;
    res.end(`
      <h1>Page not found</h1>
      <a href="/">Home</a>
    `);
  }
});

server.listen(3000, () => console.log("Server runs on port 3000..."));
