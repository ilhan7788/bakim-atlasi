export function useFormValidation(){
  const errors=reactive<Record<string,string>>({})
  function check(values:Record<string,string>,rules:Record<string,(value:string)=>string>){
    for(const key of Object.keys(errors))delete errors[key]
    for(const [key,rule] of Object.entries(rules)){const message=rule(values[key]||'');if(message)errors[key]=message}
    return Object.keys(errors).length===0
  }
  const required=(v:string)=>v.trim()?'':'Bu alan zorunludur.'
  const email=(v:string)=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'':'Geçerli bir e-posta girin.'
  const password=(v:string)=>v.length>=6?'':'En az 6 karakter girin.'
  return {errors,check,required,email,password}
}
