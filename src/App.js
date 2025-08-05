
import { Routes, Route } from "react-router-dom";
import Home from "./Component/Home";
import Form from "./Component/Form";
import './App.css';
import { useState } from "react"



function App() {
  const [savedData, setSavedData] = useState([]);  //For all saved datas
  const [isEdit, setIsEdit] = useState(false);   //Use for edit option
  const [editIndex, setEditIndex] = useState()   //Use for getting index value
  const [inputValue, setInputValue] = useState({   // input format
    name: '',
    age: '',
    city: '',
    phone: ''

  });
  return (
    <>


      <Routes>
        <Route path="/"
          element={<Home savedData={savedData}
            setSavedData={setSavedData}
            inputValue={inputValue}
            setInputValue={setInputValue}
            isEdit={isEdit}
            setIsEdit={setIsEdit}
            setEditIndex={setEditIndex} />} />
        <Route path="/form"
          element={<Form savedData={savedData}
            setSavedData={setSavedData}
            inputValue={inputValue}
            setInputValue={setInputValue}
            isEdit={isEdit}
            setIsEdit={setIsEdit}
            editIndex={editIndex} />} />

      </Routes>

    </>

  );
}

export default App;
