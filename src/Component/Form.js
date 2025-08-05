import { useNavigate } from "react-router-dom";

const Form = ({ savedData, setSavedData, inputValue, setInputValue, isEdit, editIndex, setIsEdit }) => {

    // Getting values
    const handleDetect = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setInputValue({ ...inputValue, [name]: value });
    }
    const navigate = useNavigate();

    //Submitting value
    const handleSubmit = () => {
        if (isEdit) {
            const tempArray = savedData.map((data, index) => {
                return index === editIndex ? inputValue : data
            })
            setSavedData(tempArray)
            setIsEdit(false)
        } else {
            const updateData = [...savedData, inputValue];
            setSavedData(updateData);
            console.log(updateData);
        }
        navigate("/");
        setInputValue({
            name: "",
            age: "",
            email: "",
            phone: ""
        });
    }

    return (
        <div className="container  mt-5 d-flex justify-content-center" >
            <div className="card rounded-5 border-4" style={{ width: "600px", borderBottom: "4px solid indigo" }}>
                <div className="card-title d-flex justify-content-center p-2 mt-2"><h3 style={{ color: 'maroon' }}> Fill Information</h3></div>
                <div className="p-3">
                    <input name="name"    //Name
                        value={inputValue.name}
                        className="form-control"
                        onChange={handleDetect}
                        placeholder="Full Name" />
                </div>
                <div className="p-3">
                    <input name="age"     //Age
                        value={inputValue.age}
                        className="form-control "
                        onChange={handleDetect}
                        placeholder="Age" />
                </div>
                <div className="p-3">
                    <input name="email"   //Email
                        value={inputValue.email}
                        className="form-control"
                        onChange={handleDetect}
                        placeholder="Email" />
                </div>
                <div className="p-3">
                    <input name="phone"   //Phone
                        value={inputValue.phone}
                        className="form-control "
                        onChange={handleDetect}
                        placeholder=" Phone No" />
                </div>
                <div> <button className="btn btn-primary mt-3 d-inline mb-1 ms-3" onClick={handleSubmit}>Submit</button></div>
            </div>

        </div>
    )
}
export default Form