export default async function handler(req,res){
if(req.method!=="POST")return res.status(405).json({error:"POST only"});
try{
const {image,mimeType,pair,tf}=req.body;
const prompt=`You are SPIDERBULL AI, expert price action trader. Analyze this ${pair||""} ${tf||""} chart screenshot carefully.
READ the price scale on the right side. Use visible prices to calculate exact Entry, Stop Loss, TP1, TP2. Estimate between scale numbers if needed. NEVER say "Not clear", "cannot read", or "Wait" without a price. NEVER use Neutral bias.
Pick the BEST ONE strategy that fits now: Breakout, Breakout Retest, Liquidity Sweep Reversal, Trendline Break, Double Top/Bottom, Head and Shoulders, Engulfing Reversal, or Support/Resistance Rejection.
Bias must be Bullish or Bearish based on structure, trend, liquidity, candle close.
If price is not at entry yet, give the exact trigger price to wait for.
Reply in this exact format:
**Pair:** ${pair||""} | **Timeframe:** ${tf||""}
**Bias:** Bullish/Bearish
**Strategy:** name
**Entry Zone:** exact price
**Stop Loss:** exact price
**TP1:** exact price
**TP2:** exact price
**Risk:Reward:** 1:x
**Confidence:** x%
**Reason:** 3 short reasons: structure, liquidity, candle
**Invalidation:** exact price where idea is wrong
**Action:** BUY NOW / SELL NOW / WAIT FOR [exact price]`;
const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt},{inline_data:{mime_type:mimeType||"image/jpeg",data:image}}]}]})});
const data=await r.json();
const text=data.candidates?.[0]?.content?.parts?.[0]?.text||data.error?.message||"No response, try again";
res.status(200).json({result:text});
}catch(e){res.status(500).json({error:e.message});}
}
