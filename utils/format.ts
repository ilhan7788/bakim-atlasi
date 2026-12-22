export const money=(value:number)=>new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY'}).format(value)
export const blankAddress=()=>({id:'',name:'',city:'',district:'',street:'',phone:''})

export const cartKey=(p:{id:string;size:string})=>p.id+':'+p.size
