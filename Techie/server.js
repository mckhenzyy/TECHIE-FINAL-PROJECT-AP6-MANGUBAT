import http from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('dist');
const server=http.createServer(async(req,res)=>{try{const p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(p!==root&&!p.startsWith(root+path.sep))throw Error();const file=p===root?path.join(root,'index.html'):p;res.setHeader('Content-Type',({'.html':'text/html','.css':'text/css','.js':'text/javascript'})[path.extname(file)]||'text/plain');res.end(await readFile(file));}catch{res.writeHead(404);res.end('Not found');}});
const startingPort=Number(process.env.PORT||5173);
let port=startingPort;
if(!Number.isInteger(port)||port<1||port>65535){console.error('PORT must be an integer between 1 and 65535.');process.exit(1);}
server.on('error',error=>{
  if(error.code==='EADDRINUSE'&&port<Math.min(startingPort+20,65535)){
    console.log(`Port ${port} is busy. Trying ${port+1}…`);
    port++;
    server.listen(port,'127.0.0.1');
    return;
  }
  console.error(`Could not start Techie: ${error.message}`);
  process.exitCode=1;
});
server.on('listening',()=>console.log(`\nTechie is ready: http://127.0.0.1:${port}\nKeep this terminal open. Press Ctrl+C to stop.\n`));
server.listen(port,'127.0.0.1');
