// Vercel Node function. Only query the two public profiles displayed on the site.
module.exports=async function(req,res){
  if(req.method!=='GET')return res.status(405).end()
  async function contributions(){
    const r=await fetch('https://github.com/users/sattunithin73/contributions',{signal:AbortSignal.timeout(6500)})
    if(!r.ok)return null
    const text=(await r.text()).replace(/<[^>]+>/g,' ')
    const total=text.match(/([0-9,]+)\s+contributions?\s+in\s+the\s+last\s+year/i)
    return total?Number(total[1].replaceAll(',','')):null
  }
  async function solved(){
    const r=await fetch('https://leetcode.com/graphql/',{
      method:'POST',headers:{'Content-Type':'application/json','Referer':'https://leetcode.com/u/Sattu_Nithin73/'},
      body:JSON.stringify({query:'{ matchedUser(username:"Sattu_Nithin73"){ submitStatsGlobal { acSubmissionNum {difficulty count} } } }'}),
      signal:AbortSignal.timeout(6500)
    })
    if(!r.ok)return null
    return (await r.json()).data?.matchedUser?.submitStatsGlobal.acSubmissionNum.find(x=>x.difficulty==='All')?.count??null
  }
  const [gh,lc]=await Promise.allSettled([contributions(),solved()])
  res.setHeader('Cache-Control','public, s-maxage=1800, stale-while-revalidate=3600')
  return res.json({contributions:gh.value??null,solved:lc.value??null})
}
