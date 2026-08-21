import http from "http"

const server = http.createServer((req, res) => {
    res.writeHead(200,{'content-type':"text/html"});
    console.log("Server hit by client");
    res.write("<h2>Hello Client</h2>");  
    res.end();
});
server.listen(4444, () => console.log("Server is running..."));
