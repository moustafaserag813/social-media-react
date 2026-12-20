import axios from "axios";
import type { RegisterData } from "../types/RegisterData";
import  type { logInData } from '../types/logInData';




 class AuthServices  {

    async register(RegisterData : RegisterData){
 const {data} = await axios.post('https://route-posts.routemisr.com/users/signup' , RegisterData);
   

return data

}




 async login(logInData : logInData){
 const {data} = await axios.post('https://route-posts.routemisr.com/users/signin', logInData);
   
 return data 
  }

async getUserData(){
   const {data} = await axios.get('https://route-posts.routemisr.com/users/profile-data' , {
      headers:{
         token : localStorage.getItem('token')
      }
   })
   return data;
}



 }
export const authServices = new AuthServices() 