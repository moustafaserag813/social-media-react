import { useEffect, useState, type ReactElement } from "react";
import { AuthContext } from "./AuthContext";
import { authServices } from "../services/AuthServices";


export default  function AuthContextProvider({
  children,
}: {
  children: ReactElement;
}) {

  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [userData, setUserData] = useState();
  const [isLoading, setIsLoading] = useState(true);

  async function grtUserData() {
    try {
        const {data} = await authServices.getUserData()
        setUserData(data.user)
        setIsUserLoggedIn(true)
        setIsLoading(false)
   
    } catch  {
       setIsUserLoggedIn(false)
       setIsLoading(false)
       localStorage.removeItem('token')
 
    }
    
  }
   useEffect(()=> {
    if(localStorage.getItem('token')){
        grtUserData()
    }
    else{
       setIsLoading(false)
    }
   } , []);

  return (
    <AuthContext.Provider value={{ isUserLoggedIn, setIsUserLoggedIn , userData , isLoading}}>
      {children}
    </AuthContext.Provider>
  );
}
