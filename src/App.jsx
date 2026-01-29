import { useEffect, useState } from "react"

import { toast, ToastContainer } from "react-toastify";
import Swal from "sweetalert2";
import DisplayForm from "./components/DisplayForm";
import DisplayTable from "./components/DisplayTable";

const App = () => {

  const [Employees,Setemployees] =useState(()=>{
     const data=JSON.parse(localStorage.getItem("Employee")) || [];
     return data;
  });

  const[editEmployees,SeteditEmployees] =useState(null);

const AddEmployees = (emp) => {
    Swal.fire({
      title: 'Submit employee?',
      text: 'Do you want to add this employee?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, add',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        Setemployees([...Employees, emp]);
        toast.success("Employee Data Added Successfully!!!");
      }
  });
}

  const deleteEmployees =(id)=>{
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you really want to delete this employee?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        let newEmployees = Employees.filter((emp) => emp.id !== id);
        Setemployees(newEmployees);
        toast.success("Employee Data Deleted Successfully!!!");
      }
    });
  }

  const updateEmployees=(id)=>{
      let editEmployee= Employees.find(emp =>emp.id == id);
      SeteditEmployees( editEmployee);
  }

  const updateEmployeesData=(data)=>{
      let updatedData= Employees.map(emp =>emp.id== data.id ? data :emp);
      Setemployees(updatedData);
      SeteditEmployees(null)
      toast.success("Employee Data Edited Successfully!!!");
  }

   useEffect(()=>{
          localStorage.setItem("Employee",JSON.stringify(Employees));
  },[Employees]);

  return (
    <div className="bg-gray-900 min-h-screen">
        <DisplayForm AddEmployees={AddEmployees} editEmployees={editEmployees} updateEmployeesData={updateEmployeesData}/>
        <DisplayTable Employees={Employees} deleteEmployees={deleteEmployees} updateEmployees={updateEmployees}/>
        <ToastContainer />
    </div>
  )
}

export default App
