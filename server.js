const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const routes = {'/':['public/index.html','text/html'], '/app.js':['public/app.js','text/javascript'], '/api/preguntas':['banco-preguntas.json','application/json'], '/api/profesional':['banco-profesional.json','application/json']};
http.createServer((req,res)=>{
 const route=routes[new URL(req.url,'http://localhost').pathname];
 if(!route){res.writeHead(404);return res.end('No encontrado');}
 fs.readFile(path.join(__dirname,route[0]),(err,data)=>{
 if(err){res.writeHead(500);return res.end('No se pudo cargar el archivo');}
 res.writeHead(200,{'Content-Type':route[1]+'; charset=utf-8','Cache-Control':'no-store'});res.end(data);
 });
}).listen(process.env.PORT||3000,'0.0.0.0');
