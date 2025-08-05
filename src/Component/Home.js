import React from "react";
import {  useNavigate } from "react-router-dom"

const Home = ({ savedData, setSavedData,  setInputValue, setIsEdit, setEditIndex }) => {

    const navigate = useNavigate();
    // Add new record
    const handleAddRecord = () => {    
        navigate('/form');
    };
    // Delete
    const handledelete = (index) => {
        const confirmed = window.confirm("Are you sure you want to delete this record?");
        if(confirmed){
             console.log(index)
        const tempArray = [...savedData]
        tempArray.splice(index, 1);
        setSavedData(tempArray)
        }
 
    }
    //Edit
    const handleEdit = (index) => {
        setIsEdit(true)

        setEditIndex(index)
        setInputValue(savedData[index])
        navigate('/form')

    }

    return (
        <div className="container mt-5 d-flex justify-content-center" >
            <div className="card rounded-5 border-4" style={{width:"800px", borderTop: "4px solid indigo"}}  >
                <div className="card-title d-flex justify-content-center p-2 mt-2"><h3 style={{  color: 'maroon' }}>STUDENT DETAILS</h3></div>
               <div> <button className="btn btn-primary d-inline p-2 mb-3 ms-3 " onClick={handleAddRecord}>Add New Student</button></div>
                <table className="table " >
                    <thead >
                        <div className="bg-success"></div>
                        <tr  >
                            <th scope="col">S NO</th>
                            <th scope="col">Name</th>
                            <th scope="col">Age</th>
                            <th scope="col">Email</th>
                            <th scope="col">Phone No</th>
                            <th scope="col">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {savedData.map((data, index) => {
                            return <tr >
                                <th scope="row">{index + 1}</th>
                                <td >{data.name}</td>
                                <td>{data.age}</td>
                                <td>{data.email}</td>
                                <td>{data.phone}</td>
                                <td><button className="btn btn-success" onClick={() => handleEdit(index)}>Edit</button></td>
                                <td><button className="btn btn-danger" onClick={() => handledelete(index)}>delete</button></td>
                            </tr  >
                        })}

                    </tbody>
                </table>
            </div>

        </div>
    )
}
export default Home