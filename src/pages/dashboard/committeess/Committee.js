import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { useEffect, useState } from "react";
import toast, { Toaster } from 'react-hot-toast';
import "./committee.css"

export default function Committe() {
    const[committees,setCommittees]=useState([])
    const[runEffect,setRunEffect]=useState(0)
    const[showModal,setShowModal]=useState(false)
    const[committeeName,setCommitteeName]=useState("")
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
           toast.error("error fetching data")
         }
        }
        getCommitte()
       },[runEffect])

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            let res = await axios.post("http://localhost:8000/api/committees", 
                { name: committeeName },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );
            if (res.status === 200) {
                toast.success("Committee added successfully!");
                setCommitteeName("");
                setShowModal(false);
                setRunEffect((prev) => prev + 1);
            }
        } catch (error) {
            console.log(error);
            toast.error("Error adding committee");
        }
    };
     
      async function handleDelete(id){
        const token = localStorage.getItem("token");

        try {
            let res=await axios.post(`http://127.0.0.1:8000/api/committees/delete/${id}`, {}, {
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
  return (
    <div className="committees-parent">
              <Toaster position="top-right" />

        {/* Add Committee Button */}
        <div className="mb-3">
            <button 
                className="btn btn-warning add-committe-btn" 
                onClick={() => setShowModal(true)}
            >
                Add New Committee
            </button>
        </div>

        <table class="table table-striped table-dark">
      <thead>
        
        <tr className="text-center">
          <th scope="col">id</th>
          <th scope="col">name</th>
          <th scope="col">actions</th>
          
        </tr>
      </thead>
      <tbody className="text-center">
        {committees? committees.map((element,index)=>(
            <tr>
                <td>{index+1}</td>
                <td>{element.name}</td>
                <td onClick={()=>handleDelete(element.id)}><FontAwesomeIcon icon="fa-solid fa-trash" style={{color: "#ff0000",cursor:"pointer"}} /></td>
            </tr>
        )):""}
      </tbody>
    </table>

    {/* Bootstrap Modal */}
    {showModal && (
        <div className="modal fade show d-flex align-items-center justify-content-center" style={{display: 'flex'}} tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content bg-dark text-light border border-secondary">
                    <div className="modal-header border-secondary">
                        <h5 className="modal-title">Add New Committee</h5>
                        <button 
                            type="button" 
                            className="btn-close btn-close-white" 
                            onClick={() => setShowModal(false)}
                        ></button>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">
                            <div className="mb-3">
                                <label htmlFor="committeeName" className="form-label">Committee Name</label>
                                <input
                                    type="text"
                                    className="form-control bg-dark text-light border-secondary"
                                    id="committeeName"
                                    value={committeeName}
                                    onChange={(e) => setCommitteeName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <div className="modal-footer border-secondary">
                            <button 
                                type="button" 
                                className="btn btn-secondary" 
                                onClick={() => setShowModal(false)}
                            >
                                Cancel
                            </button>
                            <button type="submit" className="btn btn-warning">
                                Add Committee
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )}

    {/* Modal Backdrop */}
    {showModal && (
        <div 
            className="modal-backdrop fade show" 
            onClick={() => setShowModal(false)}
        ></div>
    )}
    </div>
  );
}
