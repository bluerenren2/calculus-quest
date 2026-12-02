/* Local preview only; production is served as static files by GitHub Pages. */
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const root=__dirname;
const publicFiles=new Set(['index.html','style.css','app.js','engine.js','questions.js','pixel.js','loader.js','service-worker.js','icon.svg','quest-pixel.woff2']);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.woff2':'font/woff2'};
const port=Number(process.env.PORT)||4173;
http.createServer((req,res)=>{let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(400);res.end();return;}const name=pathname==='/'?'index.html':pathname.slice(1);if(!publicFiles.has(name)){res.writeHead(404);res.end('Not found');return;}fs.readFile(path.join(root,name),(error,data)=>{if(error){res.writeHead(500);res.end('Unable to read file');return;}res.writeHead(200,{'Content-Type':mime[path.extname(name)],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:data);});}).listen(port,'127.0.0.1',()=>console.log(`Calculus Quest: http://127.0.0.1:${port}`));
