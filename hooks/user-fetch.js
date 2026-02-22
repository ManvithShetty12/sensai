import { useState } from "react";
import { toast } from "sonner"
// in this cd is like the updateUser from (user.js) file 
const useFetch=(cb)=>{
const [data,setData]=useState(undefined);
const [loading,setLoading]=useState(null);
const [error,setError]=useState(null);
const fn=async(...agrs)=>{
setLoading(true)
setError(null)

 try {
    // this argumment ...args is takes as many values and then convert or store in a array form
    const response=await cb(...agrs);
    console.log(response)
    setData(response)
    setError(null)
 } catch (error) {
    setError(error);
    // know how it s inner working
    console.log(error.message)
    toast.error(error.message);
 }
 finally{
    setLoading(false)
 }
}
return {data,loading,error,fn,setData}
}
export default useFetch;