// Cashfree backend starter. Keep API credentials on the server only.
// Install: npm install express dotenv
// Run:     node server.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const crypto = require('crypto');
const app = express();
app.use(express.json());
app.use(express.static(__dirname));
const PORT = process.env.PORT || 5000;
const CASHFREE_BASE = process.env.CASHFREE_MODE === 'production' ? 'https://api.cashfree.com/pg' : 'https://sandbox.cashfree.com/pg';
const API_VERSION = '2023-08-01';
function configured(){return Boolean(process.env.CASHFREE_CLIENT_ID && process.env.CASHFREE_CLIENT_SECRET)}
function headers(){return {'Content-Type':'application/json','x-client-id':process.env.CASHFREE_CLIENT_ID,'x-client-secret':process.env.CASHFREE_CLIENT_SECRET,'x-api-version':API_VERSION,'x-request-id':crypto.randomUUID()}}
app.post('/api/create-order',async(req,res)=>{
  if(!configured())return res.status(503).json({error:'Cashfree credentials are not configured'});
  try{
    const orderId='aktu_notes_'+Date.now();
    const payload={order_id:orderId,order_amount:29.00,order_currency:'INR',customer_details:{customer_id:'notes_'+Date.now(),customer_phone:process.env.CUSTOMER_PHONE||'9999999999'},order_meta:{return_url:`${process.env.PUBLIC_BASE_URL}/payment-return?order_id=${orderId}`}};
    const r=await fetch(`${CASHFREE_BASE}/orders`,{method:'POST',headers:headers(),body:JSON.stringify(payload)});
    const data=await r.json();if(!r.ok)return res.status(r.status).json({error:data.message||'Cashfree order creation failed'});
    res.json({order_id:data.order_id,payment_session_id:data.payment_session_id,mode:process.env.CASHFREE_MODE==='production'?'production':'sandbox'});
  }catch(e){console.error(e);res.status(500).json({error:'Could not create payment order'})}
});
app.get('/api/verify-payment/:orderId',async(req,res)=>{
  if(!configured())return res.status(503).json({error:'Cashfree credentials are not configured'});
  try{
    const r=await fetch(`${CASHFREE_BASE}/orders/${encodeURIComponent(req.params.orderId)}`,{headers:headers()});
    const data=await r.json();if(!r.ok)return res.status(r.status).json({error:data.message||'Could not verify order'});
    res.json({paid:data.order_status==='PAID',terminal:['PAID','EXPIRED','TERMINATED'].includes(data.order_status),status:data.order_status});
  }catch(e){console.error(e);res.status(500).json({error:'Payment verification failed'})}
});
app.get('/payment-return',(req,res)=>res.redirect('/'));
app.listen(PORT,()=>console.log(`Portfolio payment server running on http://localhost:${PORT}`));
