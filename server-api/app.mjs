import express from 'express'
import cors from 'cors'
import { readFileSync } from 'node:fs'
const load = name => JSON.parse(readFileSync(new URL('./data/'+name+'.json', import.meta.url), 'utf8'))
const products=load('products'), categories=load('categories'), brands=load('brands'), campaigns=load('campaigns'), banners=load('banners')
export const app=express()
app.use(cors({origin: (origin,cb)=>cb(null,!origin || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))}))
app.use(express.json({limit:'32kb'}))
const send=(res,data)=>res.json({data})
const single=(res,items,id)=>{const found=items.find(p=>p.id===id); return found?send(res,found):res.status(404).json({error:'Kayıt bulunamadı'})}
const str=v=>typeof v==='string'?v:''
function list(req,res,source=products){
 const q=str(req.query.q).trim().toLocaleLowerCase('tr'), cat=str(req.query.category), brand=str(req.query.brand)
 const max=Number(req.query.maxPrice)||Infinity
 const page=Math.max(1,Math.floor(Number(req.query.page)||1)), limit=Math.min(100,Math.max(1,Math.floor(Number(req.query.limit)||12)))
 let result=source.filter(p=>(!q||(p.name+' '+p.description).toLocaleLowerCase('tr').includes(q))&&(!cat||p.categoryId===cat)&&(!brand||p.brandId===brand)&&p.price<=max)
 switch(req.query.sort){case 'price-asc':result.sort((a,b)=>a.price-b.price);break;case 'price-desc':result.sort((a,b)=>b.price-a.price);break;case 'rating':result.sort((a,b)=>b.rating-a.rating);break;case 'name':result.sort((a,b)=>a.name.localeCompare(b.name,'tr'));break}
 res.json({data:result.slice((page-1)*limit,page*limit),total:result.length,page,limit})
}
app.get('/api/health',(_,res)=>send(res,{status:'ok'}))
app.get('/api/products', (req,res)=>list(req,res))
app.get('/api/products/:id', (req,res)=>single(res,products,req.params.id))
app.get('/api/categories', (_,res)=>send(res,categories))
app.get('/api/categories/:id', (req,res)=>single(res,categories,req.params.id))
app.get('/api/categories/:id/products', (req,res)=>list(req,res,products.filter(p=>p.categoryId===req.params.id)))
app.get('/api/brands', (_,res)=>send(res,brands))
app.get('/api/brands/:id', (req,res)=>single(res,brands,req.params.id))
app.get('/api/brands/:id/products', (req,res)=>list(req,res,products.filter(p=>p.brandId===req.params.id)))
app.get('/api/campaigns', (_,res)=>send(res,campaigns))
app.get('/api/banners', (_,res)=>send(res,banners))
app.get('/api/search', (req,res)=>list(req,res))
app.get('/api/suggestions', (req,res)=>{const q=str(req.query.q).toLocaleLowerCase('tr');send(res,products.filter(p=>p.name.toLocaleLowerCase('tr').includes(q)).slice(0,5).map(p=>({id:p.id,name:p.name})))})
app.get('/api/recommendations/:id', (req,res)=>{const p=products.find(p=>p.id===req.params.id);if(!p)return res.status(404).json({error:'Ürün bulunamadı'});send(res,products.filter(x=>x.categoryId===p.categoryId&&x.id!==p.id).slice(0,4))})
app.get('/api/featured', (_,res)=>send(res,products.filter(p=>p.tags.includes('Çok Satan')).slice(0,8)))
app.use((_,res)=>res.status(404).json({error:'Uç bulunamadı'}))
