import React, { useState, useEffect } from "react";
import { API } from "../api";

function AttendanceList(){

  const [records,setRecords] = useState([]);
  const [filteredRecords,setFilteredRecords] = useState([]);

  const [filterDate,setFilterDate] = useState("");
  const [filterEmp,setFilterEmp] = useState("");
  const [filterStatus,setFilterStatus] = useState("");

  const load = async () => {
    const res = await API.get("/attendance");
    setRecords(res.data);
    setFilteredRecords(res.data);
  };

  useEffect(()=>{
    load();
  },[]);

  // Filter records
  const applyFilter = () => {

    let data = records;

    if(filterDate){
      data = data.filter(r => r.date === filterDate);
    }

    if(filterEmp){
      data = data.filter(r =>
        r.employee_id.toLowerCase().includes(filterEmp.toLowerCase())
      );
    }

    if(filterStatus){
      data = data.filter(r => r.status === filterStatus);
    }

    setFilteredRecords(data);
  };

  // Reset filters
  const resetFilter = () => {
    setFilterDate("");
    setFilterEmp("");
    setFilterStatus("");
    setFilteredRecords(records);
  };

  // Count total present days for employee
  const totalPresentDays = (empId) => {

    return records.filter(
      r => r.employee_id === empId && r.status === "Present"
    ).length;

  };

  // Update status locally
  const updateStatus = (index,value)=>{

    const newRecords = [...filteredRecords];
    newRecords[index].status = value;

    setFilteredRecords(newRecords);

  };

  // Save attendance
  const save = async(record)=>{

    await API.post("/attendance",{
      employee_id:record.employee_id,
      date:record.date,
      status:record.status
    });

    alert("Attendance Updated");

  };

  return(

    <div>

      <h2>Attendance Details</h2>

      {/* Filters */}
      <div className="form" style={{marginBottom:"15px"}}>

        <input
        type="date"
        value={filterDate}
        onChange={(e)=>setFilterDate(e.target.value)}
        />

        <input
        placeholder="Employee ID"
        value={filterEmp}
        onChange={(e)=>setFilterEmp(e.target.value)}
        />

        <select
        value={filterStatus}
        onChange={(e)=>setFilterStatus(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>

        <button onClick={applyFilter}>Filter</button>

        <button onClick={resetFilter}>Reset</button>

      </div>

      {/* Attendance Table */}

      <table border="1" cellPadding="8">

        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Date</th>
            <th>Status</th>
            <th>Total Present Days</th>
            <th>Save</th>
          </tr>
        </thead>

        <tbody>

          {filteredRecords.map((r,index)=>(

            <tr key={index}>

              <td>{r.employee_id}</td>

              <td>{r.date}</td>

              <td>

                <select
                value={r.status}
                onChange={(e)=>updateStatus(index,e.target.value)}
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                </select>

              </td>

              <td>{totalPresentDays(r.employee_id)}</td>

              <td>
                <button onClick={()=>save(r)}>Save</button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  )

}

export default AttendanceList;