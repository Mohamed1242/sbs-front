import { createContext, useEffect, useState } from "react";

export const User=createContext()
export default function UserAuth({children}){
    const[auth,setAuth]=useState("")
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
          setAuth(token);
        }
      }, []);
    return(
        <User.Provider value={{auth,setAuth}}>
            {children}
        </User.Provider>
    )
}