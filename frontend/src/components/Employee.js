import React, { useState, useEffect } from "react";
import { API } from "../api";

function Employee() {

  const [employees, setEmployees] = useState([]);
  const [formError,setFormError] = useState("");

  const [form, setForm] = useState({
    employee_id:"",
    full_name:"",
    email:"",
    department:""
  });

  const [errors, setErrors] = useState({});

  const load = async () => {
    const res = await API.get("/employees");
    setEmployees(res.data);
  };

  useEffect(()=>{
    load();
  },[]);

  const submit = async () => {

    let newErrors = {};

    if (!form.employee_id) newErrors.employee_id = true;
    if (!form.full_name) newErrors.full_name = true;
    if (!form.email) newErrors.email = true;
    if (!form.department) newErrors.department = true;

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setFormError("⚠ Please add required details");
      return;
    }

    setFormError("");

    try {

      await API.post("/employees", form);

      setForm({
        employee_id:"",
        full_name:"",
        email:"",
        department:""
      });

      setErrors({});
      load();

    } catch (error) {
      console.error(error);
    }
  };

  const del = async(id)=>{
    await API.delete(`/employees/${id}`);
    load();
  }

  return(
    <div>

      <h2>Add Employee</h2>

      {/* Error Banner */}
      {formError && (
        <div className="errorBanner">
          {formError}
        </div>
      )}

      <div style={{marginBottom:20}}>

        <input
        placeholder="Employee ID"
        className={errors.employee_id ? "errorInput" : ""}
        value={form.employee_id}
        onChange={(e)=>{
          setForm({...form,employee_id:e.target.value});
          setErrors({...errors, employee_id:false});
        }}
        />

        <input
        placeholder="Full Name"
        className={errors.full_name ? "errorInput" : ""}
        value={form.full_name}
        onChange={(e)=>{
          setForm({...form,full_name:e.target.value});
          setErrors({...errors, full_name:false});
        }}
        />

        <input
        placeholder="Email"
        className={errors.email ? "errorInput" : ""}
        value={form.email}
        onChange={(e)=>{
          setForm({...form,email:e.target.value});
          setErrors({...errors, email:false});
        }}
        />

        <input
        placeholder="Department"
        className={errors.department ? "errorInput" : ""}
        value={form.department}
        onChange={(e)=>{
          setForm({...form,department:e.target.value});
          setErrors({...errors, department:false});
        }}
        />

        <button onClick={submit}>Add</button>

      </div>

      <table border="1" cellPadding="8">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {employees.map(e=>(
            <tr key={e.employee_id}>
              <td>{e.employee_id}</td>
              <td>{e.full_name}</td>
              <td>{e.email}</td>
              <td>{e.department}</td>
              <td>
                <button onClick={()=>del(e.employee_id)}>Delete</button>
              </td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}

export default Employee