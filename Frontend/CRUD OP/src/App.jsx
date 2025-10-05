import React from "react";
import { useState } from "react";

const App = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    password: "",
  });

  const handleChange = (e)=>{
    const {name, value}= e.target
    setForm({
      ...form,
      [name]: value
    })
  }

  const submitHandler = async()=>{
    // api call

    let res = await fetch("http://localhost:3000/user/add", {
      method: "POST",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify(form)
    })
  }

  return (
    <div>
      <input type="text" name="firstName" onChange={handleChange}/>
      <input type="text" name="lastName" onChange={handleChange}/>
      <input type="text" name="userName" onChange={handleChange}/>
      <input type="text" name="password" onChange={handleChange}/>

      <button onClick={submitHandler}>submit</button>
    </div>
  );
};

export default App;
