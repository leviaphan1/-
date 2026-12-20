const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname,types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.mp4':'video/mp4','.svg':'image/svg+xml','.woff2':'font/woff2'};
http.createServer((req,res)=>{
 let url;try{url=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400);return res.end()}
 let file=path.resolve(root,'.'+(url==='/'?'/index.html':url));
 if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end()}
 fs.stat(file,(err,s)=>{if(err||!s.isFile()){res.writeHead(404);return res.end('Not found')}
 let h={'Content-Type':types[path.extname(file)]||'application/octet-stream','Accept-Ranges':'bytes'};
 let r=req.headers.range;if(r){let m=/^bytes=(\d+)-(\d*)$/.exec(r);if(!m){res.writeHead(416);return res.end()}let start=+m[1],end=m[2]?Math.min(+m[2],s.size-1):s.size-1;if(start>end||start>=s.size){res.writeHead(416,{'Content-Range':'bytes */'+s.size});return res.end()}res.writeHead(206,{...h,'Content-Range':'bytes '+start+'-'+end+'/'+s.size,'Content-Length':end-start+1});fs.createReadStream(file,{start,end}).pipe(res)}
 else{res.writeHead(200,{...h,'Content-Length':s.size});if(req.method==='HEAD')res.end();else fs.createReadStream(file).pipe(res)}
 });
}).listen(process.env.PORT||4173,'127.0.0.1',()=>console.log('List Tea House: http://127.0.0.1:'+(process.env.PORT||4173)));
