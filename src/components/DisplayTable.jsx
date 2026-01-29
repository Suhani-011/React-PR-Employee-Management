import { useState } from "react";

const DisplayTable = ({Employees,deleteEmployees,updateEmployees}) => {
const [searchText, setSearchText] = useState("");
const [filterDept, setFilterDept] = useState("all");
const [sortType, setSortType] = useState("");

let processedEmployees = [...Employees];
if (searchText !== "") {
  processedEmployees = processedEmployees.filter((emp) =>
    emp.name.toLowerCase().includes(searchText.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchText.toLowerCase())
  );
}
if (filterDept !== "all") {
  processedEmployees = processedEmployees.filter(
    (emp) => emp.depart === filterDept
  );
}
if (sortType === "name-asc") {
  processedEmployees.sort((a, b) => a.name.localeCompare(b.name));
}
else if (sortType === "name-desc") {
  processedEmployees.sort((a, b) => b.name.localeCompare(a.name));
}
else if (sortType === "salary-asc") {
  processedEmployees.sort((a, b) => Number(a.salary) - Number(b.salary));
}
else if (sortType === "salary-desc") {
  processedEmployees.sort((a, b) => Number(b.salary) - Number(a.salary));
}

  return (
  <div className="mx-auto max-w-7xl mt-10">
  <p className="text-white text-2xl text-center mb-5 font-semibold">Employee List</p>

  <div className="flex flex-wrap gap-4 justify-center mb-6 px-4">
    <input type="text" placeholder="Search..." className="p-2 rounded bg-gray-700 text-white" value={searchText} onChange={(e)=>setSearchText(e.target.value)} />
    <select className="p-2 rounded bg-gray-700 text-white" value={filterDept} onChange={(e)=>setFilterDept(e.target.value)}>
      <option value="all">All Departments</option>
      <option value="Software Development">Software Development</option>
      <option value="Full-Stack Developer">Full-Stack Developer</option>
      <option value="Backend Developer">Backend Developer</option>
      <option value="Frontend Developer">Frontend Developer</option>
    </select>
    <select className="p-2 rounded bg-gray-700 text-white" value={sortType} onChange={(e)=>setSortType(e.target.value)}>
      <option value="">No Sort</option>
      <option value="name-asc">Name A-Z</option>
      <option value="name-desc">Name Z-A</option>
      <option value="salary-asc">Salary Low → High</option>
      <option value="salary-desc">Salary High → Low</option>
    </select>
  </div>

  <div className="overflow-x-auto px-4">
    {processedEmployees.length>0 ? (
      <table className="w-full text-sm text-white bg-gray-800 rounded-lg">
        <thead className="bg-gray-700">
          <tr>
            <th className="p-3">#</th>
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Salary</th>
            <th className="p-3">Phone</th>
            <th className="p-3">Department</th>
            <th className="p-3">Gender</th>
            <th className="p-3">Skills</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {processedEmployees.map((emp,idx)=>(
            <tr key={emp.id} className="border-t border-gray-700">
              <td className="p-3">{idx+1}</td>
              <td className="p-3">{emp.name}</td>
              <td className="p-3">{emp.email}</td>
              <td className="p-3">$ {emp.salary}</td>
              <td className="p-3">{emp.phone}</td>
              <td className="p-3">{emp.depart}</td>
              <td className="p-3">{emp.gender}</td>
              <td className="p-3">{emp.skills.join(" , ")}</td>
              <td className="p-3 flex gap-3">
                <span className="text-blue-400 cursor-pointer" onClick={()=>updateEmployees(emp.id)}>Edit</span>
                <span className="text-red-400 cursor-pointer" onClick={()=>deleteEmployees(emp.id)}>Delete</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    ):(
      <div className="text-center text-white py-20">No employees found</div>
    )}
  </div>
</div>
  )
}

export default DisplayTable
