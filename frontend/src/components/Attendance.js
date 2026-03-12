
import React, { useState } from "react";
import { API } from "../api";

function Attendance(){

  const [employee_id,setEmployeeId] = useState("");
  const [date,setDate] = useState("");
  const [status,setStatus] = useState("Present");

  const submit = async () => {

    await API.post("/attendance",{
      employee_id,
      date,
      status
    });

    alert("Attendance saved");
  };

  return(
    <div>

      <h2>Attendance</h2>

      <input
      placeholder="Employee ID"
      onChange={(e)=>setEmployeeId(e.target.value)}
      />

      <input
      type="date"
      onChange={(e)=>setDate(e.target.value)}
      />

      <select
      onChange={(e)=>setStatus(e.target.value)}
      >
        <option>Present</option>
        <option>Absent</option>
      </select>

      <button onClick={submit}>Mark</button>

    </div>
  )
}

export default Attendance
