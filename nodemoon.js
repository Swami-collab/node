/*
manam node lo webserver create chesinappudu node server.js ani run chestam 
dantlo chinna change chesina kani malli server ni stop chesi fresh ga run cheyyali,
ila kastam ga untundi kabatti nodemon use createHistogram,idi code lo changes chesina 
pratisari automatic ga reload chestundi
*/


const http = require("http");
const server = http.createServer((req, res) => {
//   console.log(req.url);
//   console.log(res);
res.write("hello world using nodemon");
res.end("  hellooo mastaaruuu")
})


server.listen(3000,()=>{
    console.log("Server running on port 3000")
})








//Code లో changes చేసి save చేసినప్పుడు server 
// ని automatically restart చేసే development tool.

/*
ఇప్పుడు code లో ఏదైనా change చేస్తే:
1. File save చేయాలి.
2. Ctrl + C ద్వారా server stop చేయాలి.
3. మళ్ళీ node index.js ద్వారా server start చేయాలి.
4. Browser refresh చేయాలి.
ప్రతిసారీ ఇలా చేయడం కష్టంగా ఉంటుంది. అందుకే Nodemon ఉపయోగిస్తాం.
*/