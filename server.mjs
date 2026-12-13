import 'dotenv/config';
import express from 'express';
import Stripe from 'stripe';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const app=express();
const catalog=JSON.parse(readFileSync(new URL('./catalog.json',import.meta.url),'utf8'));
app.use(express.json({limit:'8kb'}));
app.post('/api/checkout',async(req,res)=>{
 const ids=req.body?.ids;
 if(!Array.isArray(ids)||!ids.length||ids.length>1000||ids.some(id=>typeof id!=='string'))return res.status(400).json({error:'Invalid shopping bag.'});
 const items=ids.map(id=>catalog.find(p=>p.id===id));
 if(items.some(p=>!p))return res.status(400).json({error:'Unknown product.'});
 const key=process.env.STRIPE_SECRET_KEY;
 if(!key?.startsWith('sk_test_')||!process.env.PUBLIC_URL||items.some(p=>!p.priceId))return res.status(503).json({error:'Stripe test checkout is not configured yet.'});
 try{const stripe=new Stripe(key);const base=new URL(process.env.PUBLIC_URL).origin;const session=await stripe.checkout.sessions.create({mode:'payment',line_items:[...new Set(ids)].map(id=>({price:catalog.find(p=>p.id===id).priceId,quantity:ids.filter(x=>x===id).length})),success_url:base+'/success.html',cancel_url:base+'/',metadata:{product_ids:ids.join(',')}});res.json({url:session.url});}catch(e){console.error(e.message);res.status(502).json({error:'Unable to start checkout.'});}
});
app.use(express.static(fileURLToPath(new URL('./public',import.meta.url))));
app.listen(process.env.PORT||3000);
