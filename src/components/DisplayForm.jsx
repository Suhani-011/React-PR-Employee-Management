import { useEffect, useRef, useState } from "react"

const DisplayForm = ({AddEmployees,updateEmployeesData, editEmployees}) => {
    const [input,Setinput]= useState({
        name:'',email:'',phone:'',password:'',
        gender:'',depart:'',salary:'',skills:[]
    });

    useEffect(()=>{
        if(editEmployees){
            Setinput(editEmployees);
        }
    },[editEmployees])

    const formRef =useRef(null);
    const[error,setErrors]=useState({})
    const handleChange=((e)=>{
       if (e.target.type === "checkbox") {
        const value = e.target.value;
        const checked = e.target.checked;

        Setinput((prev) => {
            let updatedSkills;

            if (checked) {
            updatedSkills = [...prev.skills, value]; 
            } else {
            updatedSkills = prev.skills.filter(
                (skill) => skill !== value              
            );
            }
            return {
            ...prev,
            skills: updatedSkills
            };
        });

        setErrors((prev) => ({
            ...prev,
            skillsError: ""
        }));
        }
        else {
            Setinput({
            ...input,
            [e.target.name || e.target.id]: e.target.value
        });
    }
    const key = e.target.name || e.target.id;
    setErrors({...error,[key + "Error"]:""});
    })

    const handleSubmit =((e)=>{
         e.preventDefault();
         const errors={};
        
        const regex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if(input.name.trim()===""){
            errors.nameError="Enter a valid name"
        }
        if(input.email.trim()==="" || !regex.test(input.email.trim()) ){
            errors.emailError="Enter a vaild email"
        }
        if(input.salary<=0){
            errors.salaryError="Enter a proper salary"
        }
        if(input.depart === ""){
            errors.departError = "Please select a department";
        }
        if(input.gender === ""){
            errors.genderError="Please select a gender"
        }
        if(input.phone.trim().length < 10){
            errors.phoneError="Please enter a proper 10 digit phone no."
        }
        if(input.password.trim().length <8){
            errors.passwordError="Please enter a 8 characters password."
        }
        if(input.skills.length === 0){
            errors.skillsError="Kindly select atleast one skill";
        }
        setErrors(errors);
        
        if(Object.keys(errors).length>0) return;

        if(editEmployees){
             updateEmployeesData(input);
        }
        else{
          const emp={
             id: Date.now(),
             ...input
         }
          AddEmployees(emp);
        }
        Setinput({
        name:'',email:'',phone:'',password:'',
        gender:'',depart:'',salary:'',skills:[]
    });
    })

  return (
    <div>
        <h2 className="text-gray-200 text-3xl font-semibold text-center pt-6">Employee Management</h2>

        <form className="max-w-6xl mx-auto mt-10 bg-gray-800 border border-gray-700 rounded-lg p-8" onSubmit={handleSubmit} ref={formRef}>
            
            {/* ROW 1 */}
            <div className="flex flex-wrap">
                <div className="w-full lg:w-4/12 px-3">
                    <label className="text-gray-300 text-sm">Name</label>
                    <input type="text" id="name" className="w-full mt-1 p-2 bg-gray-700 rounded text-gray-200" value={input.name} onChange={handleChange}/>
                    <p className="text-red-400 text-sm">{error.nameError || ""}</p>
                </div>

                <div className="w-full lg:w-4/12 px-3">
                    <label className="text-gray-300 text-sm">Email</label>
                    <input type="email" id="email" className="w-full mt-1 p-2 bg-gray-700 rounded text-gray-200" value={input.email} onChange={handleChange}/>
                    <p className="text-red-400 text-sm">{error.emailError || ""}</p>
                </div>

                <div className="w-full lg:w-4/12 px-3">
                    <label className="text-gray-300 text-sm">Salary</label>
                    <input type="number" id="salary" className="w-full mt-1 p-2 bg-gray-700 rounded text-gray-200" value={input.salary} onChange={handleChange}/>
                    <p className="text-red-400 text-sm">{error.salaryError || ""}</p>
                </div>
            </div>

            {/* ROW 2 */}
            <div className="flex flex-wrap mt-6">
                <div className="w-full lg:w-4/12 px-3">
                    <label className="text-gray-300 text-sm">Phone</label>
                    <input type="tel" id="phone" className="w-full mt-1 p-2 bg-gray-700 rounded text-gray-200" value={input.phone} onChange={handleChange}/>
                    <p className="text-red-400 text-sm">{error.phoneError || ""}</p>
                </div>

                <div className="w-full lg:w-4/12 px-3">
                    <label className="text-gray-300 text-sm">Department</label>
                    <select id="depart" className="w-full mt-1 p-2 bg-gray-700 rounded text-gray-200" value={input.depart} onChange={handleChange}>
                        <option value="">Select Department</option>
                        <option value="Software Development">Software Development</option>
                        <option value="Full-Stack Developer">Full-Stack Developer</option>
                        <option value="Backend Developer">Backend Developer</option>
                        <option value="Frontend Developer">Frontend Developer</option>
                    </select>
                    <p className="text-red-400 text-sm">{error.departError || ""}</p>
                </div>

                <div className="w-full lg:w-4/12 px-3">
                    <label className="text-gray-300 text-sm">Password</label>
                    <input type="password" id="password" className="w-full mt-1 p-2 bg-gray-700 rounded text-gray-200" value={input.password} onChange={handleChange}/>
                    <p className="text-red-400 text-sm">{error.passwordError || ""}</p>
                </div>
            </div>

            {/* ROW 3 */}
            <div className="flex flex-wrap mt-8">
                <div className="w-full lg:w-4/12 px-3">
                    <p className="text-gray-300 mb-2">Gender</p>
                    <div className="flex gap-6 text-gray-200">
                        <label><input type="radio" name="gender" value="Male" checked={input.gender==="Male"} onChange={handleChange}/> Male</label>
                        <label><input type="radio" name="gender" value="Female" checked={input.gender==="Female"} onChange={handleChange}/> Female</label>
                    </div>
                    <p className="text-red-400 text-sm">{error.genderError || ""}</p>
                </div>

                <div className="w-full lg:w-8/12 px-3">
                    <p className="text-gray-300 mb-2">Skills</p>
                    <div className="flex flex-wrap gap-4 text-gray-200">
                        {["HTML","CSS","JavaScript","React","Node.js"].map(skill=>(
                            <label key={skill}>
                                <input type="checkbox" value={skill} checked={input.skills.includes(skill)} onChange={handleChange}/> {skill}
                            </label>
                        ))}
                    </div>
                    <p className="text-red-400 text-sm">{error.skillsError || ""}</p>
                </div>

                <div className="w-full mt-7 px-3 flex items-end justify-center">
                    <button type="submit" className={`px-6 py-2 rounded text-white ${editEmployees ? "bg-gray-600 hover:bg-gray-500" : "bg-gray-700 hover:bg-gray-600"}`}>
                        {editEmployees ? "Update" : "Submit"}
                    </button>
                </div>
            </div>

        </form>
    </div>
  )
}

export default DisplayForm
