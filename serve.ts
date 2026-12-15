// Local-only static server; no dependencies or build step.
import {createServer} from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import {resolve,sep,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('./game/',import.meta.url)).replace(/\/$/,'');
const types:Record<string,string>={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'};
createServer((req,res)=>{
 try{
 const url=new URL(req.url??'/','http://localhost');
 const path=decodeURIComponent(url.pathname);
 const file=resolve(root,'.'+(path.endsWith('/')?path+'index.html':path));
 if(!file.startsWith(root+sep)){res.writeHead(403).end();return;}
 const stat=statSync(file);if(!stat.isFile())throw new Error('not a file');
 res.writeHead(200,{'content-type':types[extname(file)]??'application/octet-stream','content-length':stat.size,'cache-control':'no-store'});createReadStream(file).pipe(res);
 }catch{res.writeHead(404).end('Not found');}
}).listen(8080,'127.0.0.1',()=>console.log('The Brass Quay: http://localhost:8080'));
