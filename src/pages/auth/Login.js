import {  useContext, useState } from "react";
import "./login.css";
import axios from "axios";
import { User } from "../../contexts/Auth";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from 'react-hot-toast';
export default  function Login() {
  const[Email,setEmail]=useState("")
  const[Password,setPassword]=useState("")
  let user=useContext(User)
  let nav=useNavigate()
  const notify = () => toast.error('Here is your toast.');
  async function handleSubmit(e) {
    e.preventDefault()
    try {
      let res = await axios.post("http://localhost:8000/api/login", {
        email: Email,
        password: Password
      }, {
        headers: {
          Authorization: `Bearer `
        }
      })
      console.log(res);
      if(res.status===200 && res.data.message.token){
        
        user.setAuth(res.data.message.token)
        toast.success("welcome")
        localStorage.setItem("token",res.data.message.token)
        nav("/dashboard")
      }
      
    } catch (error) {
      console.log(error);
      if(error.status===422){
        
        toast.error('please type email or password corectly.');
      }else if(error.status===401){
        
        toast.error('wrong email or password.');

      }
    }
  }
  return (
    <div className="login-container d-flex justify-content-center align-items-center" style={{height:"100vh",background:"black"}}>
      <div className="row m-0 login">
        <div className="login-form col-12 col-lg-6">
          <h2>login</h2>
          <form onSubmit={handleSubmit}>  
            <div className="form__group field">
              <input
                type="text"
                className="form__field"
                placeholder="Name"
                required=""
                onChange={(e)=>setEmail(e.target.value)}
              ></input>
              <label  className="form__label">
                Email
              </label>
            </div>
            <div className="form__group field">
              <input
                type="text"
                className="form__field"
                placeholder="Name"
                required=""
                onChange={(e)=>setPassword(e.target.value)}

              ></input>
              <label  class="form__label">
                Password
              </label>
            </div>
            <button >Login</button>
          </form>
        </div>
        <div className="login-welcome col-12 col-lg-6">
          <h2>welcome back!</h2>
        </div>
      </div>
      <Toaster />
    </div>
  );
}
