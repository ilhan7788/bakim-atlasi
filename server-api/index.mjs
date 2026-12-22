import { app } from './app.mjs'
app.listen(Number(process.env.PORT)||3001,'127.0.0.1',()=>console.log('Catalog API: http://localhost:3001/api'))
