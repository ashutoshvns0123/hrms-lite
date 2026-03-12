import React, { useEffect, useState } from "react";
import { API } from "../api";

function Dashboard(){

  const [employees,setEmployees] = useState([]);
  const [attendance,setAttendance] = useState([]);

  const load = async () => {

    const emp = await API.get("/employees");
    const att = await API.get("/attendance");

    setEmployees(emp.data);
    setAttendance(att.data);

  };

  useEffect(()=>{
    load();
  },[]);

  const presentCount = attendance.filter(a => a.status === "Present").length;
  const absentCount = attendance.filter(a => a.status === "Absent").length;

  return(

    <div>

      <h2>Dashboard</h2>

      <div style={{display:"flex",gap:"20px"}}>

        <div className="card">
          <h3>Total Employees</h3>
          <p>{employees.length}</p>
        </div>

        <div className="card">
          <h3>Present</h3>
          <p>{presentCount}</p>
        </div>

        <div className="card">
          <h3>Absent</h3>
          <p>{absentCount}</p>
        </div>

      </div>

    </div>

  )

}

export default Dashboard