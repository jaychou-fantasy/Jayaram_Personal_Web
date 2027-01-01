import {get,put} from "@vercel/blob";
import {verify,createHash,createPublicKey} from "node:crypto";
export const runtime = "nodejs";
const writer = "MCowBQYDK2VwAyEAI/MTNxz05oH9K2pj/WfyftLoHpTFPtUQwBu1UPuAqnI=";
const headers={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff","Content-Security-Policy":"default-src 'none'; sandbox","Content-Type":"application/octet-stream"};
const reply=(status=403)=>new Response(null,{status,headers});
const digest=(v:Buffer)=>createHash("sha256").update(v).digest("hex");
async function read(path:string) {
  const r=await get("archive/v1/"+path,{access:"private",useCache:false});
  return r?.statusCode===200?r.stream:null;
}
export async function GET(){return reply(401)}
export async function POST(req:Request) {
  const name=req.headers.get("x-item")||"", time=req.headers.get("x-time")||"";
  const key=req.headers.get("x-device")||"", sig=req.headers.get("x-proof")||"";
  const action=req.headers.get("x-operation")||"", pub=key===writer;
  if(!/^(manifest|devices|[a-f0-9]{64})$/.test(name)||!/^\d{13}$/.test(time)||Math.abs(Date.now()-Number(time))>90000||
     !/^(read|write)$/.test(action)||!key||key.length>155||sig.length>100||!sig||(!pub&&(action!=="read"||name==="devices")))return reply();
  if(!pub&&(!key.startsWith("MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQg")||key.length!==124))return reply();
  if(Number(req.headers.get("content-length")||0)>3200000)return reply(413);
  const body=Buffer.from(await req.arrayBuffer());
  if(body.length>3200000||(!pub&&body.length))return reply();
  const hash=digest(body);
  try{
    const k=createPublicKey({key:Buffer.from(key,"base64"),format:"der",type:"spki"});
    if(!pub&&k.asymmetricKeyDetails?.namedCurve!=="prime256v1")return reply();
    if(!verify(pub?null:"sha256",Buffer.from(["archive/v1",action,name,time,hash].join("\n")),{key:k,dsaEncoding:"ieee-p1363"},Buffer.from(sig,"base64")))return reply();
  }catch{return reply()}
  try{
    if(!pub){
      const auth=await read("devices");
      if(!auth)return reply();
      const ids=await new Response(auth).json();
      if(!Array.isArray(ids)||ids.length>2||!ids.includes(digest(Buffer.from(key,"base64"))))return reply();
    }
    if(action==="write"){
      if(name.length===64&&name!==hash)return reply(400);
      if(name==="devices"){
        const ids=JSON.parse(body.toString());
        if(!Array.isArray(ids)||ids.length>2||ids.some(x=>!/^([a-f0-9]{64})$/.test(x)))return reply(400);
      }
      await put("archive/v1/"+name,body,{access:"private",addRandomSuffix:false,allowOverwrite:true,contentType:"application/octet-stream"});
      return reply(204);
    }
    const stream=await read(name);
    return stream?new Response(stream,{headers}):reply(404);
  }catch{return reply(503)}
}
