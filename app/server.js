const http=require("http"),fs=require("fs");
http.createServer((req,res)=>{
  if(req.url.startsWith("/api/buses")){res.writeHead(200,{"Content-Type":"application/json"});res.end(JSON.stringify([{id:"volvo-9600",name:"Garuda Volvo"},{id:"scania-ac",name:"Amaravati Scania"}]));}
  else if(req.url==="/api/book"){let b="";req.on("data",c=>b+=c);req.on("end",()=>{res.writeHead(200,{"Content-Type":"application/json"});res.end(JSON.stringify({pnr:"SB994210",...JSON.parse(b)}));});}
  else{res.writeHead(200,{"Content-Type":"text/html"});res.end(fs.readFileSync("app/index.html"));}
}).listen(3000);