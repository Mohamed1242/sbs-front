import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { useEffect, useState } from "react";
import toast, { Toaster } from 'react-hot-toast';
import "../../style.css"

export default function InstructoreMember() {
    const[runEffect,setRunEffect]=useState(0)
    const[applications,setApplications]=useState([])
    const[editingStatus,setEditingStatus]=useState(null)
    const token = localStorage.getItem("token");

    useEffect(()=>{
        async function getApplicants() {
         try {
           let res=await axios.get("http://127.0.0.1:8000/api/instructore_member",{
             headers: {
               Authorization: `Bearer ${token}`,
               "Content-Type": "application/json",
             },
           })
           console.log(res);
           if (res.status === 200) {
             setApplications(res.data.data)
             
           }
         } catch (error) {
           console.log(error);
           toast.error("error fetching data")
         }
        }
        getApplicants()
       },[runEffect])

 
     
      async function handleDelete(id){
        const token = localStorage.getItem("token");

        try {
            let res=await axios.post(`http://127.0.0.1:8000/api/instructore_member/delete/${id}`, {}, {
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            })
            if (res.status === 200) {
                toast.success("deleted succefully ")
                setRunEffect(((...rev)=>rev+1))
            }
          } catch (error) {
            console.log(error);
            toast.error("error deleting data")
          } 
       }

       async function handleStatusChange(id, newStatus) {
        const token = localStorage.getItem("token");
        console.log(id,newStatus);
        try {
            let res = await axios.post(`http://127.0.0.1:8000/api/instructor-members/${id}/status`, {
                statues: newStatus
            }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            });
            
            if (res.status === 200) {
                toast.success("Status updated successfully");
                setEditingStatus(null);
                setRunEffect((prev) => prev + 1);
            }
        } catch (error) {
            console.log(error);
            toast.error("Error updating status");
        }
    }

    const getStatusValue = (statusText) => {
        switch(statusText?.toLowerCase()) {
            case 'pending': return 0;
            case 'accepted': return 1;
            case 'rejected': return 2;
            default: return 0;
        }
    }

    const handleStatusClick = (id) => {
        setEditingStatus(id);
    }

  return (
    <div className="committees-parent">
              <Toaster position="top-right" />

      

        <table class="table table-striped table-dark">
      <thead>
        
        <tr className="text-center">
          <th scope="col">#</th>
          <th scope="col">Name</th>
          <th scope="col">Email</th>
          <th scope="col">Collage</th>
          <th scope="col">Faculty</th>
          <th scope="col">Phone</th>
          <th scope="col">Committee</th>
          <th scope="col">Experience</th>
          <th scope="col">Position</th>
          <th scope="col">Status</th>
          <th scope="col"></th>
          
        </tr>
      </thead>
      <tbody className="text-center">
        {applications? applications.map((element,index)=>(
            <tr>
                <td>{index+1}</td>
                <td>{element.name}</td>
                <td>{element.email}</td>
                <td>{element.collage}</td>
                <td>{element.facullty}</td>
                <td>
                  <a 
                    href={`https://wa.me/20${element.phone}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    {element.phone}
                  </a>
                </td>
                <td>{element.committees[0]}</td>
                <td>{element.experience}</td>
                <td>{element.position}</td>
                <td>
                    {editingStatus === element.id ? (
                        <select 
                            value={getStatusValue(element.statues_text)} 
                            onChange={(e) => handleStatusChange(element.id, parseInt(e.target.value))}
                            className="form-select form-select-sm"
                            style={{minWidth: "100px"}}
                            autoFocus
                        >
                            <option value={0}>Pending</option>
                            <option value={1}>Accepted</option>
                            <option value={2}>Rejected</option>
                        </select>
                    ) : (
                        <span 
                            onClick={() => handleStatusClick(element.id)}
                            style={{cursor: "pointer", textDecoration: "underline"}}
                        >
                            {element.statues_text || "Pending"}
                        </span>
                    )}
                </td>
                <td onClick={()=>handleDelete(element.id)}><FontAwesomeIcon icon="fa-solid fa-trash" style={{color: "#ff0000",cursor:"pointer"}} /></td>
            </tr>
        )):""}
      </tbody>
    </table>

   
    </div>
  );
}
