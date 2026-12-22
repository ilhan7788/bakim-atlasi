import {test,before,after} from 'node:test'
import assert from 'node:assert/strict'
import { app } from '../server-api/app.mjs'
let server,base
before(async()=>{server=app.listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));base='http://127.0.0.1:'+server.address().port+'/api'})
after(()=>server.close())
const get=async path=>(await fetch(base+path)).json()
test('catalog minimums',async()=>{assert.equal((await get('/products?limit=100')).data.length,100);assert.equal((await get('/categories')).data.length,10);assert.equal((await get('/brands')).data.length,8)})
test('pagination/filter/sort',async()=>{const r=await get('/products?category=cilt&limit=3&page=2&sort=price-asc');assert.equal(r.total,10);assert.equal(r.data.length,3);assert.ok(r.data.every(p=>p.categoryId==='cilt'));assert.ok(r.data[0].price<=r.data[1].price)})
test('search and 404',async()=>{assert.ok((await get('/search?q=serum')).total>0);assert.equal((await fetch(base+'/products/unknown')).status,404)})
test('all remaining catalog routes',async()=>{for(const p of ['/health','/products/p001','/categories/cilt','/categories/cilt/products','/brands/brand-1','/brands/brand-1/products','/campaigns','/banners','/suggestions?q=lu','/recommendations/p001','/featured'])assert.ok((await fetch(base+p)).ok,p)})
