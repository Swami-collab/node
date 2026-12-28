/*ఈ statement ద్వారా Node.js లో ఉన్న HTTP module ని మన JavaScript file లోకి import చేసుకుంటున్నాం.
- http — Node.js లో ఉన్న built-in module.*/
const http = require("http");
const server = http.createServer((req, res) => {
  console.log(req.url);
  console.log(res);
//   res.write("hello world");
//   res.write("hello mastaruuu");
 
  console.log(req.url)
  switch (req.url) {
    case "/home":
      res.end("Home page");
      break;
    case "/about":
      res.end("About");
      break;
    case "/contact":
      res.end("Contact page");
  }
});

server.listen(3000, () => {
  console.log("server is running on port 3000");
});



/*
1. Client ఎవరు? Server ఎవరు?
- Client: నువ్వు ఉపయోగిస్తున్న Brave browser.
- Server: VS Code లో నువ్వు రాసి, Node.js ద్వారా run చేస్తున్న server program.
- Request: Browser నుంచి server కి పంపించే అభ్యర్థన.
- Response: Server నుంచి browser కి పంపించే సమాధానం.
*/

/*

2. Request ఎవరు పంపించారు?
నువ్వు browser లో:
http://localhost:3000/contact
అని enter చేసినప్పుడు, browser automatically server
 కి HTTP request పంపిస్తుంది. నువ్వు ప్రత్యేకంగా request పంపించే 
 code రాయాల్సిన అవసరం లేదు.
 */

/*
 req (Request Object):
Browser పంపించిన request కి సంబంధించిన information ఇందులో ఉంటుంది.


res (Response Object):
Browser కి సమాధానం పంపించడానికి Node.js ఇచ్చే object.
*/


/*
అవును. http://localhost:3000/contact అనే URL లో /contact మాత్రమే path.
*/












































/*
. res.write()
Client కి response data పంపిస్తుంది. కానీ response ని ముగించదు.
దీనిని multiple times ఉపయోగించవచ్చు.
ex::
res.write("Hello ");
res.write("Swami ");
res.write("Welcome to Node.js");
res.end();
*/

/*
res.end();
Client కి response పంపించి, response ని ముగిస్తుంది.
res.end("Hello World");
*/





/*
/*
================ SERVER CREATION IN NODE.JS ================

1. What is a Server?
--------------------
A server is a program that receives requests from clients,
processes them and sends back responses.

Client nunchi requests receive chesukoni, vatiki responses
iche program ni server antaru.


2. What is Server Creation?
---------------------------
Server create cheyyadam ante client nunchi requests
receive chesukoni, vatiki responses iche program ni
prepare cheyyadam.


3. What is a Client?
--------------------
A client is an application that sends requests to a server
and receives responses from it.

Example: Web browser (Chrome, Edge, Firefox).


4. How Client and Server Work?
------------------------------
Step 1: Client sends a request to the server.
Step 2: Server receives the request.
Step 3: Server processes the request.
Step 4: Server sends a response to the client.
Step 5: Browser displays the received response.

Example:
Browser --> Request  --> Server
Browser <-- Response <-- Server


5. Creating a Server in Node.js
-------------------------------
*/

// const http = require("http");

// const server = http.createServer((req, res) => {
//     res.end("Hello World");
// });

// server.listen(3000);

/*

6. Step-by-Step Code Explanation
--------------------------------

Step 1: Import HTTP module

const http = require("http");

- http is a built-in module in Node.js.
- require() is used to import the module.
- HTTP module is used to create web servers,
  receive HTTP requests and send HTTP responses.
- No need to install it separately.


Step 2: Create a Server

const server = http.createServer((req, res) => {
    res.end("Hello World");
});

- createServer() creates an HTTP server.
- The created server object is stored in the server variable.
- The callback function executes whenever a request arrives.
- Client ki ye response ivvalo ikkada define chestam.

req (Request):
It is an object that contains information about the
request received from the client.

res (Response):
It is an object used to send a response to the client.

res.end("Hello World"):
Sends "Hello World" to the client and ends the response.


Step 3: Start the Server

server.listen(3000);

- listen() starts the server on the specified port.
- 3000 is the port number.
- Server start ayyaka client requests kosam wait chestundi.


7. How to Run the Server?
-------------------------

Step 1: Save the JavaScript file as index.js.

Step 2: Open the terminal and execute:

node index.js

Step 3: Open the browser and enter:

http://localhost:3000

Output in Browser:
Hello World

Browser request pampistundi.
Server request receive chesukuntundi.
Callback function execute avutundi.
Server "Hello World" ane response pampistundi.
Browser aa response ni display chestundi.


8. What is Localhost?
---------------------
localhost refers to our own computer.

http://localhost:3000

http      --> Communication protocol.
localhost --> Our own computer.
3000      --> Port number.


9. What is a Port Number?
-------------------------
A port number is used to identify a particular service
running on a computer.

Multiple servers can run on different port numbers.

Example:
localhost:3000 --> Server 1
localhost:4000 --> Server 2
localhost:5000 --> Server 3

Practice kosam 3000, 4000, 5000, 8080 lanti
available port numbers use cheyavachu.

Code lo ichina port number ne browser URL lo ivvali.


10. How to Stop the Server?
---------------------------
Press Ctrl + C in the terminal.


11. Important Points
--------------------
- Server ante compulsory ga oka separate computer kaadu.
- Node.js use chesi mana laptop lone server create cheyavachu.
- createServer() creates the server.
- listen() starts the server.
- Server waits for incoming requests.
- Callback function executes for every HTTP request.
- req contains client request information.
- res is used to send a response.
- res.end() ends the response, not the server.
- Server continues running after sending a response.
- Server ni stop chese varaku requests receive chestundi.
- Port number already in use unte EADDRINUSE error vastundi.


12. Simple Summary
------------------
require("http") --> Import HTTP module.
createServer()  --> Create a server.
listen()        --> Start the server.
req             --> Receive request information.
res             --> Send response.
res.end()       --> End the response.
Ctrl + C        --> Stop the server.

============================================================
*/
