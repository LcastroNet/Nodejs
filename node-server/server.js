const http = require('http');


const server = http.createServer((req, res) => {

    res.writeHead(200, { 'Content-Type': 'text/plain'});
    res.end('Hello, World!');
}); 


//Calling the SERVER FUNC

//Declaring the server port 
const port = 3000;
const host = 'localhost';

//Calling the SERVER FUNC
server.listen(port, host, () => {

    console.log(`Server running at http://${host}:${port}/`);
    
});