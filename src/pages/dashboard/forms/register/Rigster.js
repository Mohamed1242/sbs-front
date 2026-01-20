import axios from "axios";
import { useEffect, useState } from "react";
import toast, { Toaster } from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

export default function Rigster() {
  const[registerError,setRegisterError]=useState({
    statue:false,
    message:"",
    access:false
  })
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    committee_ids:"",
    phone: "",
    picture: null
  });
  const nav=useNavigate()
  const [committees,setCommittees]=useState([])
  const token = localStorage.getItem("token");
  
  useEffect(()=>{
   async function getCommitte() {
    try {
      let res=await axios.get("http://127.0.0.1:8000/api/committees",{
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      console.log(res.data.data);
      if (res.status === 200) {
        setCommittees(res.data.data)
        
      }
    } catch (error) {
      console.log(error);
    }
   }
   getCommitte()
  },[])

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'picture') {
      setFormData((prevState) => ({
        ...prevState,
        [name]: files[0]
      }));
    } else {
      setFormData((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    }
  };

  async function handleSubmit  (e)  {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('password', formData.password);
      formDataToSend.append('password_confirmation', formData.password_confirmation);
      formDataToSend.append('committee_ids', formData.committee_ids);
      formDataToSend.append('phone', formData.phone);
      if (formData.picture) {
        formDataToSend.append('picture', formData.picture);
      }

      let res = await axios.post(
        "http://localhost:8000/api/register",
        formDataToSend,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(res)
      if(res.status===200){
        toast.success("Admin added successfully!");
        setRegisterError({
          statue:true,
          message:"Admin added successfully!",
          access:"success"
        })
      }
      if(res.data.message==="token is expired"){
        setRegisterError({
          statue:"true",
          message:"token is expired please login again",
          access:"danger"
        })
        setTimeout(()=>{
          nav("/admin-login")
        },3000)
      }
    } catch (error) {
      console.log(error);
      toast.error('Failed to create admin');

    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <Toaster position="top-right" />
      <form
        onSubmit={handleSubmit}
        className="form w-50 bg-secondary d-flex flex-column justify-content-between align-items-center  gap-3 p-5  rounded"
      >
        
        <div className=" w-100 form-group">
          <input
          required
            className="form-control"
            placeholder="Username"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className=" w-100 form-group">
          <input
          required
            className="form-control"
            placeholder="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className=" w-100 form-group">
          <input
          required
            className="form-control"
            placeholder="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        <div className=" w-100 form-group">
          <input
          required
            className="form-control"
            placeholder="Confirm Password"
            type="password"
            name="password_confirmation"
            value={formData.password_confirmation}
            onChange={handleChange}
          />
        </div>
        <div className=" w-100 form-group">
          <select
          
            className="form-select"
            aria-label="Default select example"
            name="committee_ids"
            value={formData.committee_ids}
            onChange={handleChange}
          >
            <option value="">Select Committee</option>
            { committees? committees.map((committee) => (
              <option key={committee.id} value={committee.id}>
                {committee.name}
              </option>
            )):""}
          </select>
        </div>
        <div className=" w-100 form-group">
          <input
          required
            className="form-control"
            placeholder="Profile Picture"
            type="file"
            name="picture"
            onChange={handleChange}
            accept="image/*"
          />
        </div>
        <div className=" w-100 form-group">
          <input
            required
            className="form-control"
            placeholder="Phone Number"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
            {registerError.statue?  <div className={`alert alert-${registerError.access}`} role="alert">
              {registerError.message}
        </div>:""}
        <button type="submit" className="btn btn-warning">
          Add Admin
        </button>
      </form>
    </div>
  );
}
