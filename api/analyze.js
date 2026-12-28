export default async function handler(req,res){
if(req.method!=="POST")return res.status(405).json({error:"Method not allowed"});
try{
const{image}=req.body;
if(!image)return res.status(400).json({error:"No image"});
const base64=image.split(",")[1];
const mime=image.split(";")[0].split(":")[1];
const prompt=`You are SpiderBull AI, a Smart Money Concepts chart analyst. Analyze ONLY what is visible. Never invent prices you cannot read. If unclear say Not clear from screenshot.
Reply exactly:Check strategies, pick best match only:
1. Liquidity Sweep + MSS + FVG entry
2. Order Block retest + confirmation candle
3. Breaker Block retest
4. Premium/Discount + OTE 62-79% retracement
If none clear, Bias must be Neutral - Wait, no entry.
Strategy Match:
Confluence Score: /10
Pair / Timeframe:
Bias: Bullish / Bearish / Neutral - Wait
Market Structure:
Liquidity:
Order Block / FVG:
Premium / Discount:
Entry Zone:
Invalidation:
Target 1:
Target 2:
Confirmation Needed:
Risk Warning: Educational analysis, not financial advice.`;
const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt},{inlineData:{mimeType:mime,data:base64}}]}]})});
const data=await r.json();
if(!r.ok)throw new Error(data.error?.message||"AI error");
res.status(200).json({analysis:data.candidates[0].content.parts[0].text});
}catch(e){res.status(500).json({error:e.message})}
}
