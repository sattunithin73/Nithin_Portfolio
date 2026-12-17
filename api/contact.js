module.exports=async function(req,res){
  if(req.method!=='POST')return res.status(405).end()
  if(!req.headers['content-type']?.startsWith('application/json'))return res.status(415).end()
  if(req.headers['sec-fetch-site']==='cross-site')return res.status(403).end()
  const {name,email,message}=req.body||{}
  if(![name,email,message].every(s=>typeof s==='string'&&s.trim())||
    name.length>80||/[\r\n]/.test(name)||email.length>180||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||message.length>2400)return res.status(400).end()
  const {RESEND_API_KEY,CONTACT_FROM}=process.env
  if(!RESEND_API_KEY||!CONTACT_FROM)return res.status(503).json({sent:false})
  try{
    const result=await fetch('https://api.resend.com/emails',{
      method:'POST',headers:{Authorization:'Bearer '+RESEND_API_KEY,'Content-Type':'application/json'},
      body:JSON.stringify({from:CONTACT_FROM,to:['nithins0073@gmail.com'],reply_to:email,
        subject:'Portfolio enquiry from '+name,text:message+'\n\n'+name+'\n'+email}),
      signal:AbortSignal.timeout(8000)
    })
    if(result.ok&&(await result.json()).id)return res.json({sent:true})
  }catch{}
  return res.status(502).json({sent:false})
}
