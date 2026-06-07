import { revalidatePath } from "next/cache";
import { posttask } from "./task";

export const createtask =async ({FormData})=>{
     'use server'

     const newtask = Object.fromEntries(FormData.entries());

     console.log('adding a task',newtask)
     const res= await posttask(newtask);
     if(res.ok){
          revalidatePath('/tasks')
     }
     return res;

}