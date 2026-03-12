import React, { useState } from "react";
import Employee from "./components/Employee";
import Attendance from "./components/Attendance";
import AttendanceList from "./components/AttendanceList";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {

  const [tab,setTab] = useState("employee");

  return(

    <div className="container">

      <h1>HRMS Lite</h1>

      <div className="tabs">

        <button
        className={tab==="employee"?"active":""}
        onClick={()=>setTab("employee")}
        >
        Add Employee
        </button>

        <button
        className={tab==="attendance"?"active":""}
        onClick={()=>setTab("attendance")}
        >
        Mark Attendance
        </button>

        <button
        className={tab==="records"?"active":""}
        onClick={()=>setTab("records")}
        >
        Attendance Details
        </button>

      </div>

      {tab==="employee" && <Employee/>}
      {tab==="attendance" && <Attendance/>}
      {tab==="records" && <AttendanceList/>}

    </div>

  )
}

export default App