
// import { useState } from "react";
// import { FaCalendarAlt, FaRegClock, FaMapMarkerAlt } from "react-icons/fa";

// const JobCard = ({ job}) => {
//   const [open, setOpen] = useState(false);
//   const [showApply, setShowApply] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isHover, setIsHover] = useState(false);
//   const [toastMsg, setToastMsg] = useState(null);
  
//   const [form, setForm] = useState({
//     jobId: job?._id || "",
//     jobTitle: job?.jobTitle || "",
//     designation: job?.designation || "",
//     yourName: "",
//     mobileNumber: "",
//     yourEmail: "",
//     experienceYears: "",
//     skills: "",
//     salaryExpectation: "",
//     description: "",
//     resume: null,
//   });
// const [resumeStatus, setResumeStatus] = useState({
//   status: "idle", // idle | success | error
//   message: "",
// });

//   const [errors, setErrors] = useState({});
//   const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5000";

//   if (!job) return null;

//   // Toast component
//   const Toast = () =>
//     toastMsg && (
//       <div className="fixed top-4 right-4 z-[9999] w-[320px]">
//         <div
//           className="bg-white text-black border rounded-lg shadow-lg overflow-hidden"
//           style={{ borderColor: "#dfe8ee" }}
//         >
//           <div className="px-4 py-3 text-sm">{toastMsg}</div>
//           <div className="h-1 bg-white">
//             <div
//               className="h-1 toast-progress"
//               style={{ backgroundColor: "#345261" }}
//             />
//           </div>
//         </div>
//       </div>
//     );

//   // Function to show toast
//   const showToast = (message) => {
//     setToastMsg(message);
//     // Auto hide toast after 4 seconds
//     setTimeout(() => {
//       setToastMsg(null);
//     }, 4000);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//     if (errors[name]) {
//       setErrors((prev) => ({ ...prev, [name]: "" }));
//     }
//   };

//   const handleResume = (e) => {
//   const file = e.target.files[0];
//   if (!file) return;

//   // Reset previous state
//   setResumeStatus({ status: "idle", message: "" });

//   if (file.size > 5 * 1024 * 1024) {
//     setErrors({ resume: "File must be under 5MB" });
//     setResumeStatus({
//       status: "error",
//       message: "File must be under 5MB",
//     });
//     return;
//   }

//   const allowed = ["application/pdf", "image/jpeg", "image/png"];
//   if (!allowed.includes(file.type)) {
//     setErrors({ resume: "PDF, JPG, or PNG files only" });
//     setResumeStatus({
//       status: "error",
//       message: "Only PDF, JPG, or PNG files are allowed",
//     });
//     return;
//   }

//   // SUCCESS
//   setForm((prev) => ({ ...prev, resume: file }));
//   setErrors((prev) => ({ ...prev, resume: "" }));
//   setResumeStatus({
//     status: "success",
//     message: file.name,
//   });
// };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!form.yourName.trim()) newErrors.yourName = "Name is required";
//     if (!form.mobileNumber.trim()) newErrors.mobileNumber = "Mobile number is required";
//     else if (!/^[0-9]{10}$/.test(form.mobileNumber)) {
//       newErrors.mobileNumber = "Enter a valid 10-digit mobile number";
//     }
//     if (!form.yourEmail.trim()) newErrors.yourEmail = "Email is required";
//     else if (!/\S+@\S+\.\S+/.test(form.yourEmail)) {
//       newErrors.yourEmail = "Enter a valid email address";
//     }
//     if (!form.description.trim()) newErrors.description = "Description is required";
//     if (!form.resume) newErrors.resume = "Resume is required";

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

// const resetForm = () => {
//   setForm({
//     jobId: job._id,
//     jobTitle: job.jobTitle,
//     designation: job.designation,
//     yourName: "",
//     mobileNumber: "",
//     yourEmail: "",
//     experienceYears: "",
//     skills: "",
//     salaryExpectation: "",
//     description: "",
//     resume: null,
//   });

//   setErrors({});
//   setResumeStatus({ status: "idle", message: "" }); // 🔴 IMPORTANT
// };

//   const submit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     setIsSubmitting(true);
//     try {
//       const fd = new FormData();
//       Object.keys(form).forEach((key) => {
//         if (key === "resume" && form[key]) {
//           fd.append("resume", form[key]);
//         } else {
//           fd.append(key, form[key]);
//         }
//       });

//       const res = await fetch(`${API_BASE}/api/applications`, {
//         method: "POST",
//         body: fd,
//       });

//       if (!res.ok) throw new Error("Submission failed");

//       showToast("Application submitted successfully!");
//       setShowApply(false);
//       resetForm();
//     } catch (error) {
//       console.error("Submission error:", error);
//       showToast("Failed to submit application. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div className="h-full">
      
//       <Toast />

//       <div className="job-card bg-white p-6 rounded-2xl shadow-md border border-gray-100 h-full flex flex-col">
//         <div className="w-full mb-6 flex items-center px-4 py-2 bg-[#325160] rounded-lg">

//           <span className="bg-[#e8f4fd] text-[#325160] px-2 py-[2px] rounded-full text-[11px] font-semibold whitespace-nowrap">

//             {job.jobType}
//           </span>
//           <div className="flex-1" />
//           <span className="font-semibold text-white">{job.location}</span>
//         </div>


//         <div className="flex justify-between items-center flex-grow">
//           <h2 className="text-xl text-[#395563] font-semibold">
//             {job.jobTitle}
//           </h2>
          
//           <button
//   onClick={() => setOpen(true)}
//   className="
//     flex items-center gap-1
//     whitespace-nowrap
//     border border-[#325160]
//     px-4 py-2
//     rounded-lg
//     font-semibold
//     text-[#325160]
//     hover:bg-[#325160]
//     hover:text-white
//     transition-colors
//     text-sm
//   "
// >
//   <span>Know more</span>
//   <span>→</span>
// </button>

//         </div>
//       </div>

  
//       {open && (
//         <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4">
//           <div className="bg-white rounded-xl w-[1200px] max-w-[95%] h-[90vh] p-8 relative overflow-hidden flex flex-col">
//             <button
//               className="absolute top-4 right-4 text-2xl hover:scale-110 transition-transform"
//               onClick={() => setOpen(false)}
//             >
//               ✖
//             </button>

//             <div className="flex flex-1 overflow-hidden">
//               {/* Left content */}

//               <div className="w-9/12 pr-6 border-r-2 border-[#537277] overflow-y-auto custom-scrollbar">

//                 <h1 className="text-4xl font-semibold mb-4">{job.jobTitle}</h1>

//                 <div className="mb-8">
//                   <h5 className="text-lg font-semibold mb-2">Job Summary</h5>
//                   <p className="text-[#345261]">{job.jobSummary}</p>
//                 </div>

//                 <div className="bg-[#395563] text-white pt-2 rounded-xl">
//                   <div className="flex justify-around text-center mb-6">
//                     <div>
//                       <h5 className="font-semibold">Experience</h5>
//                       <p className="font-semibold  text-lg">{job.experience}</p>
//                     </div>
//                     <div>
//                       <h5 className="font-semibold">Designation</h5>
//                       <p className="font-semibold  text-lg">{job.designation}</p>
//                     </div>
//                   </div>
//                 </div>

               
// <div className="mb-8">
//   <h5 className="text-lg font-semibold mb-3 text-[#345261]">
//     Preferred Skills
//   </h5>

//   <ul className="list-none p-0 m-0 space-y-3">
//     {job.preferredSkills?.map((skill, i) => (
//       <li key={i} className="flex items-start text-[#345261]">
//         <span className="mt-[7px] mr-3 h-[8px] w-[8px] rounded-full bg-[#345261] flex-shrink-0" />
//         <span className="leading-relaxed">{skill}</span>
//       </li>
//     ))}
//   </ul>
// </div>

              
//                 <div className="mb-8">
//                   <h5 className="text-lg font-semibold mb-3 text-[#345261]">Required Qualification</h5>
//                   <div className="space-y-1 text-[#345261]">
//                     {job.requiredQualifications?.map((q, i) => (
//                       <p key={i} className="text-[#345261]">
//                         {q}
//                       </p>
//                     ))}
//                   </div>
//                 </div>

          
// <div>
//   <h5 className="text-lg font-semibold mb-3 text-[#345261]">
//     Responsibilities & Duties
//   </h5>

//   <ul className="list-none p-0 m-0 space-y-3">
//     {(Array.isArray(job.responsibilities)
//       ? job.responsibilities
//       : job.responsibilities?.split("\n").filter(Boolean)
//     )?.map((resp, i) => (
//       <li key={i} className="flex items-start text-[#345261]">
//         <span className="mt-[7px] mr-3 h-[8px] w-[8px] rounded-full bg-[#345261] flex-shrink-0" />
//         <span className="leading-relaxed">{resp}</span>
//       </li>
//     ))}
//   </ul>
// </div>


//               </div>

//               {/* Right sidebar */}
//               <div className="w-3/12 pl-6 ">
              
//                 <div className="space-y-6 mb-6">
          
//                   <div className="flex items-center gap-3 leading-none mb-3">
//                     <FaCalendarAlt className="text-[#325160] text-lg shrink-0 mb-3" />
//                     <span className="font-semibold text-[#325160] whitespace-nowrap text-sm mb-3">
//                       {job.jobType}
//                     </span>
//                   </div>

            
//                   <div className="flex items-center gap-3 leading-none mb-3">
//                     <FaRegClock className="text-[#325160] text-lg shrink-0 mb-3" />
//                     <span className="font-semibold text-[#325160] whitespace-nowrap  text-sm mb-3">
//                       9.00 AM to 5.30 PM
//                     </span>
//                   </div>

             
//                   <div className="flex items-center gap-3 leading-none mb-3">
//                     <FaMapMarkerAlt className="text-[#325160] text-lg shrink-0 mb-3" />
//                     <span className="font-semibold text-[#325160]  text-sm mb-3">
//                       {job.location}
//                     </span>
//                   </div>
//                 </div>

//                 {job.status === "Active" ? (
//   <button
//     type="button"
//     onClick={() => {
//       resetForm();        // clear old form & resume
//       setShowApply(true);
//     }}
//     onMouseEnter={() => setIsHover(true)}
//     onMouseLeave={() => setIsHover(false)}
//     style={{
//       width: "130px",
//       height: "40px",
//       backgroundColor: isHover ? "#ffffff" : "#345261",
//       color: isHover ? "#345261" : "#ffffff",
//       border: "1px solid #345261",
//       fontWeight: "bold",
//       fontSize: "12px",
//       textTransform: "uppercase",
//       borderRadius: "12px",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       cursor: "pointer",
//       transition: "all 0.3s ease",
//     }}
//   >
//     APPLY NOW
//   </button>
// ) : (
//   <button
//     type="button"
//     disabled
//     style={{
//       width: "130px",
//       height: "40px",
//       backgroundColor: "#e5e7eb",
//       color: "#6b7280",
//       borderRadius: "12px",
//       fontWeight: "bold",
//       fontSize: "12px",
//       textTransform: "uppercase",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       border: "1px solid #d1d5db",
//       cursor: "not-allowed",
//     }}
//   >
//     NOT AVAILABLE
//   </button>
// )}

//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Application Form Modal */}
    

// {showApply && (
//   <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-4">
//     <div className="bg-white w-full max-w-[800px] rounded-2xl px-8 py-6 relative shadow-xl">
      
 
//       <button
//         onClick={() => setShowApply(false)}
//         className="absolute top-4 right-4 text-xl text-gray-500 hover:text-gray-800"
//       >
//         ✕
//       </button>

  
//       <h2 className="text-[26px] font-medium text-[#2f4b57] mb-1">
//         Apply for {job.jobTitle}
//       </h2>

//       <form onSubmit={submit} className="space-y-4">

//         <div className="grid grid-cols-2 gap-5">
//           <input
//             value={job.jobTitle}
//             readOnly
//             className="input-ui bg-gray-50"
//           />
//           <input
//             value={job.designation}
//             readOnly
//             className="input-ui bg-gray-50"
//           />
//         </div>

    
//         <div className="grid grid-cols-2 gap-5">
//           <input
//             name="yourName"
//             value={form.yourName}
//             onChange={handleChange}
//             placeholder="Your Name"
//             className="input-ui"
//           />

//           <input
//             name="mobileNumber"
//             value={form.mobileNumber}
//             placeholder="Mobile Number"
//             className="input-ui"
//             maxLength={10}
//             onChange={(e) => {
//               const v = e.target.value.replace(/\D/g, "");
//               if (v.length <= 10) {
//                 setForm((p) => ({ ...p, mobileNumber: v }));
//               }
//             }}
//           />
//         </div>

     
//         <div className="grid grid-cols-2 gap-5">
//           <input
//             name="yourEmail"
//             type="email"
//             value={form.yourEmail}
//             onChange={handleChange}
//             placeholder="Your Email"
//             className="input-ui"
//           />
//           <input
//             name="experienceYears"
//             value={form.experienceYears}
//             onChange={handleChange}
//             placeholder="Experience (in years)"
//             className="input-ui"
//           />
//         </div>

 
//         <div className="grid grid-cols-2 gap-5">
//           <input
//             name="skills"
//             value={form.skills}
//             onChange={handleChange}
//             placeholder="Skills"
//             className="input-ui"
//           />
//           <input
//             name="salaryExpectation"
//             value={form.salaryExpectation}
//             onChange={handleChange}
//             placeholder="Salary Expectation"
//             className="input-ui"
//           />
//         </div>
//  <textarea
//           name="description"
//           value={form.description}
//           onChange={handleChange}
//           placeholder="Short profile description..."
//           className="textarea-ui"
//         />
//         <label
//           htmlFor="resume-upload"
//           className="block  rounded-lg py-4 text-center cursor-pointer transition upload-box"
//           style={{
//             borderColor:
//               resumeStatus.status === "success"
//                 ? "#345261"
//                 : resumeStatus.status === "error"
//                 ? "#ef4444"
//                 : "#8aa1ad",
//           }}
//         >
//           <input
//             id="resume-upload"
//             type="file"
//             className="hidden"
//             accept="application/pdf,image/jpeg,image/png"
//             onChange={handleResume}
//           />

//           {resumeStatus.status === "idle" && (
//             <span className="text-[#345261] font-medium">
//               Upload your Resume
//             </span>
//           )}

//           {resumeStatus.status === "success" && (
//             <div className="text-[#345261] font-medium">
//               Resume uploaded successfully
//               <div className="text-sm mt-1">{resumeStatus.message}</div>
//             </div>
//           )}

//           {resumeStatus.status === "error" && (
//             <div className="text-red-600 font-medium">
//               Resume upload failed
//               <div className="text-sm mt-1">{resumeStatus.message}</div>
//             </div>
//           )}
//         </label>

    
//         <div className="pt-3">
//           <button
//   type="submit"
//   disabled={isSubmitting}
//   className="
//     bg-[#3d5563]
//     text-white
//     px-2
//     py-2
//     rounded-md
//     text-xs
//     font-semibold
//     hover:bg-[#2f4b57]
//     transition
//     disabled:opacity-50
//   "
// >
//   SEND MESSAGE
// </button>

//         </div>

//       </form>
//     </div>
//   </div>
// )}

//     </div>
//   );
// };

// export default JobCard;






// import { useState } from "react";
// import { FaCalendarAlt, FaRegClock, FaMapMarkerAlt } from "react-icons/fa";

// const JobCard = ({ job }) => {
//   const [open, setOpen] = useState(false);
//   const [showApply, setShowApply] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isHover, setIsHover] = useState(false);
//   const [toastMsg, setToastMsg] = useState(null);
  
//   const [form, setForm] = useState({
//     jobId: job?._id || "",
//     jobTitle: job?.jobTitle || "",
//     designation: job?.designation || "",
//     yourName: "",
//     mobileNumber: "",
//     yourEmail: "",
//     experienceYears: "",
//     skills: "",
//     salaryExpectation: "",
//     description: "",
//     resume: null,
//   });
  
//   const [resumeStatus, setResumeStatus] = useState({
//     status: "idle",
//     message: "",
//   });

//   const [errors, setErrors] = useState({});
//   const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5000";

//   // Don't show Inactive jobs at all (already filtered in Career.js)
//   if (!job) return null;

//   // Toast component
//   const Toast = () =>
//     toastMsg && (
//       <div className="fixed top-4 right-4 z-[9999] w-[320px]">
//         <div
//           className="bg-white text-black border rounded-lg shadow-lg overflow-hidden"
//           style={{ borderColor: "#dfe8ee" }}
//         >
//           <div className="px-4 py-3 text-sm">{toastMsg}</div>
//           <div className="h-1 bg-white">
//             <div
//               className="h-1 toast-progress"
//               style={{ 
//                 backgroundColor: "#345261",
//                 animation: "toastProgress 4s linear forwards",
//                 transition:"left:right"
//               }}
//             />
//           </div>
//         </div>
//       </div>
//     );

//   // Function to show toast
//   const showToast = (message) => {
//     setToastMsg(message);
//     setTimeout(() => {
//       setToastMsg(null);
//     }, 4000);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//     if (errors[name]) {
//       setErrors((prev) => ({ ...prev, [name]: "" }));
//     }
//   };

//   const handleResume = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setResumeStatus({ status: "idle", message: "" });

//     if (file.size > 5 * 1024 * 1024) {
//       setErrors({ resume: "File must be under 5MB" });
//       setResumeStatus({
//         status: "error",
//         message: "File must be under 5MB",
//       });
//       return;
//     }

//     const allowed = ["application/pdf", "image/jpeg", "image/png"];
//     if (!allowed.includes(file.type)) {
//       setErrors({ resume: "PDF, JPG, or PNG files only" });
//       setResumeStatus({
//         status: "error",
//         message: "Only PDF, JPG, or PNG files are allowed",
//       });
//       return;
//     }

//     setForm((prev) => ({ ...prev, resume: file }));
//     setErrors((prev) => ({ ...prev, resume: "" }));
//     setResumeStatus({
//       status: "success",
//       message: file.name,
//     });
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!form.yourName.trim()) newErrors.yourName = "Name is required";
//     if (!form.mobileNumber.trim()) newErrors.mobileNumber = "Mobile number is required";
//     else if (!/^[0-9]{10}$/.test(form.mobileNumber)) {
//       newErrors.mobileNumber = "Enter a valid 10-digit mobile number";
//     }
//     if (!form.yourEmail.trim()) newErrors.yourEmail = "Email is required";
//     else if (!/\S+@\S+\.\S+/.test(form.yourEmail)) {
//       newErrors.yourEmail = "Enter a valid email address";
//     }
//     if (!form.description.trim()) newErrors.description = "Description is required";
//     if (!form.resume) newErrors.resume = "Resume is required";

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const resetForm = () => {
//     setForm({
//       jobId: job._id,
//       jobTitle: job.jobTitle,
//       designation: job.designation,
//       yourName: "",
//       mobileNumber: "",
//       yourEmail: "",
//       experienceYears: "",
//       skills: "",
//       salaryExpectation: "",
//       description: "",
//       resume: null,
//     });

//     setErrors({});
//     setResumeStatus({ status: "idle", message: "" });
//   };

//   const submit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     setIsSubmitting(true);
//     try {
//       const fd = new FormData();
//       Object.keys(form).forEach((key) => {
//         if (key === "resume" && form[key]) {
//           fd.append("resume", form[key]);
//         } else {
//           fd.append(key, form[key]);
//         }
//       });

//       const res = await fetch(`${API_BASE}/api/applications`, {
//         method: "POST",
//         body: fd,
//       });

//       if (!res.ok) throw new Error("Submission failed");

//       showToast("Application submitted successfully!");
//       setShowApply(false);
//       resetForm();
//     } catch (error) {
//       console.error("Submission error:", error);
//       showToast("Failed to submit application. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleApplyClick = () => {
//     resetForm();
//     setShowApply(true);
//   };

//   return (
//     <div className="h-full">
//       <style>{`
//         @keyframes toastProgress {
//           from { transform: scaleX(1); }
//           to { transform: scaleX(0); }
//         }
//         @keyframes pulse {
//           0%, 100% { opacity: 1; }
//           50% { opacity: 0.7; }
//         }
//       `}</style>

//       <Toast />

//       {/* JOB CARD */}
//       <div className="job-card bg-white p-6 rounded-2xl shadow-md border border-gray-100 h-full flex flex-col">
//         <div className="w-full mb-6 flex items-center px-4 py-2 bg-[#325160] rounded-lg">
//           <span className="bg-[#e8f4fd] text-[#325160] px-2 py-[2px] rounded-full text-[11px] font-semibold whitespace-nowrap">
//             {job.jobType}
//           </span>
//           <div className="flex-1" />
//           <span className="font-semibold text-white">{job.location}</span>
//         </div>

//         <div className="flex justify-between items-center flex-grow">
//           <h2 className="text-xl text-[#395563] font-semibold">
//             {job.jobTitle}
//           </h2>
          
//           <button
//             onClick={() => setOpen(true)}
//             className="
//               flex items-center gap-1
//               whitespace-nowrap
//               border border-[#325160]
//               px-4 py-2
//               rounded-lg
//               font-semibold
//               text-[#325160]
//               hover:bg-[#325160]
//               hover:text-white
//               transition-colors
//               text-sm
//             "
//           >
//             <span>Know more</span>
//             <span>→</span>
//           </button>
//         </div>
//       </div>

//       {/* Job Details Modal */}
//       {open && (
//         <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4">
//           <div className="bg-white rounded-xl w-[1200px] max-w-[95%] h-[90vh] p-8 relative overflow-hidden flex flex-col">
//             <button
//               className="absolute top-4 right-4 text-2xl hover:scale-110 transition-transform"
//               onClick={() => setOpen(false)}
//             >
//               ✖
//             </button>

//             <div className="flex flex-1 overflow-hidden">
//               {/* Left content */}
//               <div className="w-9/12 pr-6 border-r-2 border-[#537277] overflow-y-auto custom-scrollbar">
//                 {/* STATUS BANNER IN MODAL - Only show for On Hold */}
//                 {job.status === "On Hold" && (
//                   <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg flex items-center gap-2">
//                     <span className="text-orange-500">⚠️</span>
//                     <div>
//                       <span className="text-orange-700 text-sm font-semibold">
//                         This position is currently <span className="text-orange-600">ON HOLD</span>.
//                       </span>
//                       <p className="text-orange-600 text-xs mt-1">
//                         Applications are not being accepted at this time. You can still view the details below.
//                       </p>
//                     </div>
//                   </div>
//                 )}

//                 <h1 className="text-4xl font-semibold mb-4">{job.jobTitle}</h1>

//                 <div className="mb-8">
//                   <h5 className="text-lg font-semibold mb-2">Job Summary</h5>
//                   <p className="text-[#345261]">{job.jobSummary}</p>
//                 </div>

//                 <div className="bg-[#395563] text-white pt-2 rounded-xl">
//                   <div className="flex justify-around text-center mb-6">
//                     <div>
//                       <h5 className="font-semibold">Experience</h5>
//                       <p className="font-semibold text-lg">{job.experience}</p>
//                     </div>
//                     <div>
//                       <h5 className="font-semibold">Designation</h5>
//                       <p className="font-semibold text-lg">{job.designation}</p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mb-8">
//                   <h5 className="text-lg font-semibold mb-3 text-[#345261]">
//                     Preferred Skills
//                   </h5>
//                   <ul className="list-none p-0 m-0 space-y-3">
//                     {job.preferredSkills?.map((skill, i) => (
//                       <li key={i} className="flex items-start text-[#345261]">
//                         <span className="mt-[7px] mr-3 h-[8px] w-[8px] rounded-full bg-[#345261] flex-shrink-0" />
//                         <span className="leading-relaxed">{skill}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>

//                 <div className="mb-8">
//                   <h5 className="text-lg font-semibold mb-3 text-[#345261]">Required Qualification</h5>
//                   <div className="space-y-1 text-[#345261]">
//                     {job.requiredQualifications?.map((q, i) => (
//                       <p key={i} className="text-[#345261]">
//                         {q}
//                       </p>
//                     ))}
//                   </div>
//                 </div>

//                 <div>
//                   <h5 className="text-lg font-semibold mb-3 text-[#345261]">
//                     Responsibilities & Duties
//                   </h5>
//                   <ul className="list-none p-0 m-0 space-y-3">
//                     {(Array.isArray(job.responsibilities)
//                       ? job.responsibilities
//                       : job.responsibilities?.split("\n").filter(Boolean)
//                     )?.map((resp, i) => (
//                       <li key={i} className="flex items-start text-[#345261]">
//                         <span className="mt-[7px] mr-3 h-[8px] w-[8px] rounded-full bg-[#345261] flex-shrink-0" />
//                         <span className="leading-relaxed">{resp}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>

//               {/* Right sidebar */}
//               <div className="w-3/12 pl-6">
//                 <div className="space-y-6 mb-6">
//                   <div className="flex items-center gap-3 leading-none mb-3">
//                     <FaCalendarAlt className="text-[#325160] text-lg shrink-0 mb-3" />
//                     <span className="font-semibold text-[#325160] whitespace-nowrap text-sm mb-3">
//                       {job.jobType}
//                     </span>
//                   </div>

//                   <div className="flex items-center gap-3 leading-none mb-3">
//                     <FaRegClock className="text-[#325160] text-lg shrink-0 mb-3" />
//                     <span className="font-semibold text-[#325160] whitespace-nowrap text-sm mb-3">
//                       9.00 AM to 5.30 PM
//                     </span>
//                   </div>

//                   <div className="flex items-center gap-3 leading-none mb-3">
//                     <FaMapMarkerAlt className="text-[#325160] text-lg shrink-0 mb-3" />
//                     <span className="font-semibold text-[#325160] text-sm mb-3">
//                       {job.location}
//                     </span>
//                   </div>
//                 </div>

//                 {/* Conditionally render button based on status */}
//                 {job.status === "Active" ? (
//                   <button
//                     type="button"
//                     onClick={handleApplyClick}
//                     onMouseEnter={() => setIsHover(true)}
//                     onMouseLeave={() => setIsHover(false)}
//                     style={{
//                       width: "130px",
//                       height: "40px",
//                       backgroundColor: isHover ? "#ffffff" : "#345261",
//                       color: isHover ? "#345261" : "#ffffff",
//                       border: "1px solid #345261",
//                       fontWeight: "bold",
//                       fontSize: "12px",
//                       textTransform: "uppercase",
//                       borderRadius: "12px",
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       cursor: "pointer",
//                       transition: "all 0.3s ease",
//                     }}
//                   >
//                     APPLY NOW
//                   </button>
//                 ) : (
//                   <div>
//                     <button
//                       type="button"
//                       disabled
//                       style={{
//                         width: "130px",
//                         height: "40px",
//                         backgroundColor: "#f3f4f6",
//                         color: "#6b7280",
//                         border: "1px solid #d1d5db",
//                         fontWeight: "bold",
//                         fontSize: "12px",
//                         textTransform: "uppercase",
//                         borderRadius: "12px",
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         cursor: "not-allowed",
//                       }}
//                     >
//                       NOT AVAILABLE
//                     </button>
//                     <p className="text-xs text-gray-500 mt-2 max-w-[130px]">
//                       This position is currently on hold
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Application Form Modal - Only for Active jobs */}
//       {showApply && job.status === "Active" && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-4">
//           <div className="bg-white w-full max-w-[800px] rounded-2xl px-8 py-6 relative shadow-xl">
//             <button
//               onClick={() => setShowApply(false)}
//               className="absolute top-4 right-4 text-xl text-gray-500 hover:text-gray-800"
//             >
//               ✕
//             </button>

//             <h2 className="text-[26px] font-medium text-[#2f4b57] mb-1">
//               Apply for {job.jobTitle}
//             </h2>

//             <form onSubmit={submit} className="space-y-4">
//               <div className="grid grid-cols-2 gap-5">
//                 <input
//                   value={job.jobTitle}
//                   readOnly
//                   className="input-ui bg-gray-50"
//                 />
//                 <input
//                   value={job.designation}
//                   readOnly
//                   className="input-ui bg-gray-50"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-5">
//                 <input
//                   name="yourName"
//                   value={form.yourName}
//                   onChange={handleChange}
//                   placeholder="Your Name"
//                   className="input-ui"
//                 />

//                 <input
//                   name="mobileNumber"
//                   value={form.mobileNumber}
//                   placeholder="Mobile Number"
//                   className="input-ui"
//                   maxLength={10}
//                   onChange={(e) => {
//                     const v = e.target.value.replace(/\D/g, "");
//                     if (v.length <= 10) {
//                       setForm((p) => ({ ...p, mobileNumber: v }));
//                     }
//                   }}
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-5">
//                 <input
//                   name="yourEmail"
//                   type="email"
//                   value={form.yourEmail}
//                   onChange={handleChange}
//                   placeholder="Your Email"
//                   className="input-ui"
//                 />
//                 <input
//                   name="experienceYears"
//                   value={form.experienceYears}
//                   onChange={handleChange}
//                   placeholder="Experience (in years)"
//                   className="input-ui"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-5">
//                 <input
//                   name="skills"
//                   value={form.skills}
//                   onChange={handleChange}
//                   placeholder="Skills"
//                   className="input-ui"
//                 />
//                 <input
//                   name="salaryExpectation"
//                   value={form.salaryExpectation}
//                   onChange={handleChange}
//                   placeholder="Salary Expectation"
//                   className="input-ui"
//                 />
//               </div>
              
//               <textarea
//                 name="description"
//                 value={form.description}
//                 onChange={handleChange}
//                 placeholder="Short profile description..."
//                 className="textarea-ui"
//               />
              
//               <label
//                 htmlFor="resume-upload"
//                 className="block rounded-lg py-4 text-center cursor-pointer transition upload-box"
//                 style={{
//                   borderColor:
//                     resumeStatus.status === "success"
//                       ? "#345261"
//                       : resumeStatus.status === "error"
//                       ? "#ef4444"
//                       : "#8aa1ad",
//                 }}
//               >
//                 <input
//                   id="resume-upload"
//                   type="file"
//                   className="hidden"
//                   accept="application/pdf,image/jpeg,image/png"
//                   onChange={handleResume}
//                 />

//                 {resumeStatus.status === "idle" && (
//                   <span className="text-[#345261] font-medium">
//                     Upload your Resume
//                   </span>
//                 )}

//                 {resumeStatus.status === "success" && (
//                   <div className="text-[#345261] font-medium">
//                     Resume uploaded successfully
//                     <div className="text-sm mt-1">{resumeStatus.message}</div>
//                   </div>
//                 )}

//                 {resumeStatus.status === "error" && (
//                   <div className="text-red-600 font-medium">
//                     Resume upload failed
//                     <div className="text-sm mt-1">{resumeStatus.message}</div>
//                   </div>
//                 )}
//               </label>

//               <div className="pt-3">
//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="bg-[#3d5563] text-white px-2 py-2 rounded-md text-xs font-semibold hover:bg-[#2f4b57] transition disabled:opacity-50"
//                 >
//                   SEND MESSAGE
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default JobCard;


import { useState } from "react";
import { FaCalendarAlt, FaRegClock, FaMapMarkerAlt } from "react-icons/fa";

const JobCard = ({ job }) => {
  const [open, setOpen] = useState(false);
  const [showApply, setShowApply] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isHover, setIsHover] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);
  
  const [form, setForm] = useState({
    jobId: job?._id || "",
    jobTitle: job?.jobTitle || "",
    designation: job?.designation || "",
    yourName: "",
    mobileNumber: "",
    yourEmail: "",
    experienceYears: "",
    skills: "",
    salaryExpectation: "",
    description: "",
    resume: null,
  });
  
  const [resumeStatus, setResumeStatus] = useState({
    status: "idle",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5000";

  if (!job) return null;

  // Toast component
  const Toast = () =>
    toastMsg && (
      <div className="fixed top-4 right-4 z-[9999] w-[320px]">
        <div
          className="bg-white text-black border rounded-lg shadow-lg overflow-hidden"
          style={{ borderColor: "#dfe8ee" }}
        >
          <div className="px-4 py-3 text-sm">{toastMsg}</div>
          <div className="h-1 bg-white">
            <div
              className="h-1 toast-progress"
              style={{ 
                backgroundColor: "#345261",
                animation: "toastProgress 4s linear forwards",
              }}
            />
          </div>
        </div>
      </div>
    );

  // Function to show toast
  const showToast = (message) => {
    setToastMsg(message);
    setTimeout(() => {
      setToastMsg(null);
    }, 4000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleResume = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setResumeStatus({ status: "idle", message: "" });

    if (file.size > 5 * 1024 * 1024) {
      setErrors({ resume: "File must be under 5MB" });
      setResumeStatus({
        status: "error",
        message: "File must be under 5MB",
      });
      return;
    }

    const allowed = ["application/pdf", "image/jpeg", "image/png"];
    if (!allowed.includes(file.type)) {
      setErrors({ resume: "PDF, JPG, or PNG files only" });
      setResumeStatus({
        status: "error",
        message: "Only PDF, JPG, or PNG files are allowed",
      });
      return;
    }

    setForm((prev) => ({ ...prev, resume: file }));
    setErrors((prev) => ({ ...prev, resume: "" }));
    setResumeStatus({
      status: "success",
      message: file.name,
    });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.yourName.trim()) newErrors.yourName = "Name is required";
    if (!form.mobileNumber.trim()) newErrors.mobileNumber = "Mobile number is required";
    else if (!/^[0-9]{10}$/.test(form.mobileNumber)) {
      newErrors.mobileNumber = "Enter a valid 10-digit mobile number";
    }
    if (!form.yourEmail.trim()) newErrors.yourEmail = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.yourEmail)) {
      newErrors.yourEmail = "Enter a valid email address";
    }
    if (!form.description.trim()) newErrors.description = "Description is required";
    if (!form.resume) newErrors.resume = "Resume is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setForm({
      jobId: job._id,
      jobTitle: job.jobTitle,
      designation: job.designation,
      yourName: "",
      mobileNumber: "",
      yourEmail: "",
      experienceYears: "",
      skills: "",
      salaryExpectation: "",
      description: "",
      resume: null,
    });

    setErrors({});
    setResumeStatus({ status: "idle", message: "" });
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const fd = new FormData();
      Object.keys(form).forEach((key) => {
        if (key === "resume" && form[key]) {
          fd.append("resume", form[key]);
        } else {
          fd.append(key, form[key]);
        }
      });

      const res = await fetch(`${API_BASE}/api/applications`, {
        method: "POST",
        body: fd,
      });

      if (!res.ok) throw new Error("Submission failed");

      showToast("Application submitted successfully!");
      setShowApply(false);
      resetForm();
    } catch (error) {
      console.error("Submission error:", error);
      showToast("Failed to submit application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleApplyClick = () => {
    resetForm();
    setShowApply(true);
  };

  return (
    <div className="h-full">
      <style>{`
        @keyframes toastProgress {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
      `}</style>

      <Toast />

      {/* JOB CARD */}
      <div className="job-card bg-white p-6 rounded-2xl shadow-md border border-gray-100 h-full flex flex-col">
        {/* <div className="w-full mb-6 flex items-center px-4 py-2 bg-[#325160] rounded-lg">
          <span className="bg-[#e8f4fd] text-[#325160] px-2 py-[2px] rounded-full text-[11px] font-semibold whitespace-nowrap">
            {job.jobType}
          </span>
          <div className="flex-1" />
       
          {job.status === "On Hold" && (
            <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-md text-xs font-semibold mr-2">
              On Hold
            </span>
          )}
          
          <span className="font-semibold text-white">{job.location}</span>
        </div> */}
<div className="w-full mb-6 flex items-center px-4 py-2 bg-[#325160] rounded-lg">
  <span className="bg-[#e8f4fd] text-[#325160] px-2 py-[2px] rounded-full text-[11px] font-semibold whitespace-nowrap">
    {job.jobType}
  </span>
  <div className="flex-1" />
  
  {/* ✅ FIXED: Status indicator for On Hold jobs - CORRECT POSITION */}
  {/* {job.status === "On Hold" && (
    <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-md text-xs font-semibold mr-3">
      On Hold
    </span>
  )} */}
  
  <span className="font-semibold text-white">{job.location}</span>
</div>
        <div className="flex justify-between items-center flex-grow">
          <h2 className="text-xl text-[#395563] font-semibold">
            {job.jobTitle}
          </h2>
          
          <button
            onClick={() => setOpen(true)}
            className="
              flex items-center gap-1
              whitespace-nowrap
              border border-[#325160]
              px-4 py-2
              rounded-lg
              font-semibold
              text-[#325160]
              hover:bg-[#325160]
              hover:text-white
              transition-colors
              text-sm
            "
          >
            <span>Know more</span>
            <span>→</span>
          </button>
        </div>
      </div>

      {/* Job Details Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-xl w-[1200px] max-w-[95%] h-[90vh] p-8 relative overflow-hidden flex flex-col">
            <button
              className="absolute top-4 right-4 text-2xl hover:scale-110 transition-transform"
              onClick={() => setOpen(false)}
            >
              ✖
            </button>

            <div className="flex flex-1 overflow-hidden">
              {/* Left content */}
              <div className="w-9/12 pr-6 border-r-2 border-[#537277] overflow-y-auto custom-scrollbar">
                {/* STATUS BANNER IN MODAL - Only show for On Hold */}
                {/* {job.status === "On Hold" && (
                  <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg flex items-center gap-2">
                    <span className="text-orange-500">⚠️</span>
                    <div>
                      <span className="text-orange-700 text-sm font-semibold">
                        This position is currently <span className="text-orange-600">ON HOLD</span>.
                      </span>
                      <p className="text-orange-600 text-xs mt-1">
                        Applications are not being accepted at this time. You can still view the details below.
                      </p>
                    </div>
                  </div>
                )} */}

                <h1 className="text-4xl font-semibold mb-4">{job.jobTitle}</h1>

                <div className="mb-8">
                  <h5 className="text-lg font-semibold mb-2">Job Summary</h5>
                  <p className="text-[#345261]">{job.jobSummary}</p>
                </div>

                <div className="bg-[#395563] text-white pt-2 rounded-xl">
                  <div className="flex justify-around text-center mb-6">
                    <div>
                      <h5 className="font-semibold">Experience</h5>
                      <p className="font-semibold text-lg">{job.experience}</p>
                    </div>
                    <div>
                      <h5 className="font-semibold">Designation</h5>
                      <p className="font-semibold text-lg">{job.designation}</p>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h5 className="text-lg font-semibold mb-3 text-[#345261]">
                    Preferred Skills
                  </h5>
                  <ul className="list-none p-0 m-0 space-y-3">
                    {job.preferredSkills?.map((skill, i) => (
                      <li key={i} className="flex items-start text-[#345261]">
                        <span className="mt-[7px] mr-3 h-[8px] w-[8px] rounded-full bg-[#345261] flex-shrink-0" />
                        <span className="leading-relaxed">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-8">
                  <h5 className="text-lg font-semibold mb-3 text-[#345261]">Required Qualification</h5>
                  <div className="space-y-1 text-[#345261]">
                    {job.requiredQualifications?.map((q, i) => (
                      <p key={i} className="text-[#345261]">
                        {q}
                      </p>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="text-lg font-semibold mb-3 text-[#345261]">
                    Responsibilities & Duties
                  </h5>
                  <ul className="list-none p-0 m-0 space-y-3">
                    {(Array.isArray(job.responsibilities)
                      ? job.responsibilities
                      : job.responsibilities?.split("\n").filter(Boolean)
                    )?.map((resp, i) => (
                      <li key={i} className="flex items-start text-[#345261]">
                        <span className="mt-[7px] mr-3 h-[8px] w-[8px] rounded-full bg-[#345261] flex-shrink-0" />
                        <span className="leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right sidebar */}
              <div className="w-3/12 pl-6">
                <div className="space-y-6 mb-6">
                  <div className="flex items-center gap-3 leading-none mb-3">
                    <FaCalendarAlt className="text-[#325160] text-lg shrink-0 mb-3" />
                    <span className="font-semibold text-[#325160] whitespace-nowrap text-sm mb-3">
                      {job.jobType}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 leading-none mb-3">
                    <FaRegClock className="text-[#325160] text-lg shrink-0 mb-3" />
                    <span className="font-semibold text-[#325160] whitespace-nowrap text-sm mb-3">
                      9.00 AM to 5.30 PM
                    </span>
                  </div>

                  <div className="flex items-center gap-3 leading-none mb-3">
                    <FaMapMarkerAlt className="text-[#325160] text-lg shrink-0 mb-3" />
                    <span className="font-semibold text-[#325160] text-sm mb-3">
                      {job.location}
                    </span>
                  </div>
                </div>

                {/* Conditionally render button based on status */}
                {job.status === "Active" ? (
                  <button
                    type="button"
                    onClick={handleApplyClick}
                    onMouseEnter={() => setIsHover(true)}
                    onMouseLeave={() => setIsHover(false)}
                    style={{
                      width: "130px",
                      height: "40px",
                      backgroundColor: isHover ? "#ffffff" : "#345261",
                      color: isHover ? "#345261" : "#ffffff",
                      border: "1px solid #345261",
                      fontWeight: "bold",
                      fontSize: "12px",
                      textTransform: "uppercase",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                  >
                    APPLY NOW
                  </button>
                ) : (
                  <div>
                    <button
                      type="button"
                      disabled
                      style={{
                        width: "130px",
                        height: "40px",
                        backgroundColor: "#f3f4f6",
                        color: "#6b7280",
                        border: "1px solid #d1d5db",
                        fontWeight: "bold",
                        fontSize: "12px",
                        textTransform: "uppercase",
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "not-allowed",
                      }}
                    >
                      NOT AVAILABLE
                    </button>
                    <p className="text-xs text-gray-500 mt-2 max-w-[130px]">
                      This position is currently on hold
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Application Form Modal - Only for Active jobs */}
      {showApply && job.status === "Active" && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-4">
          <div className="bg-white w-full max-w-[800px] rounded-2xl px-8 py-6 relative shadow-xl">
            <button
              onClick={() => setShowApply(false)}
              className="absolute top-4 right-4 text-xl text-gray-500 hover:text-gray-800"
            >
              ✕
            </button>

            <h2 className="text-[26px] font-medium text-[#2f4b57] mb-1">
              Apply for {job.jobTitle}
            </h2>

            <form onSubmit={submit} className="space-y-4">
              <div className="grid grid-cols-2 gap-5">
                <input
                  value={job.jobTitle}
                  readOnly
                  className="input-ui bg-gray-50"
                />
                <input
                  value={job.designation}
                  readOnly
                  className="input-ui bg-gray-50"
                />
              </div>

              <div className="grid grid-cols-2 gap-5">
                <input
                  name="yourName"
                  value={form.yourName}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="input-ui"
                />

                <input
                  name="mobileNumber"
                  value={form.mobileNumber}
                  placeholder="Mobile Number"
                  className="input-ui"
                  maxLength={10}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, "");
                    if (v.length <= 10) {
                      setForm((p) => ({ ...p, mobileNumber: v }));
                    }
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-5">
                <input
                  name="yourEmail"
                  type="email"
                  value={form.yourEmail}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="input-ui"
                />
                <input
                  name="experienceYears"
                  value={form.experienceYears}
                  onChange={handleChange}
                  placeholder="Experience (in years)"
                  className="input-ui"
                />
              </div>

              <div className="grid grid-cols-2 gap-5">
                <input
                  name="skills"
                  value={form.skills}
                  onChange={handleChange}
                  placeholder="Skills"
                  className="input-ui"
                />
                <input
                  name="salaryExpectation"
                  value={form.salaryExpectation}
                  onChange={handleChange}
                  placeholder="Salary Expectation"
                  className="input-ui"
                />
              </div>
              
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Short profile description..."
                className="textarea-ui"
              />
              
              <label
                htmlFor="resume-upload"
                className="block rounded-lg py-4 text-center cursor-pointer transition upload-box"
                style={{
                  borderColor:
                    resumeStatus.status === "success"
                      ? "#345261"
                      : resumeStatus.status === "error"
                      ? "#ef4444"
                      : "#8aa1ad",
                }}
              >
                <input
                  id="resume-upload"
                  type="file"
                  className="hidden"
                  accept="application/pdf,image/jpeg,image/png"
                  onChange={handleResume}
                />

                {resumeStatus.status === "idle" && (
                  <span className="text-[#345261] font-medium">
                    Upload your Resume
                  </span>
                )}

                {resumeStatus.status === "success" && (
                  <div className="text-[#345261] font-medium">
                    Resume uploaded successfully
                    <div className="text-sm mt-1">{resumeStatus.message}</div>
                  </div>
                )}

                {resumeStatus.status === "error" && (
                  <div className="text-red-600 font-medium">
                    Resume upload failed
                    <div className="text-sm mt-1">{resumeStatus.message}</div>
                  </div>
                )}
              </label>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#3d5563] text-white px-2 py-2 rounded-md text-xs font-semibold hover:bg-[#2f4b57] transition disabled:opacity-50"
                >
                  SEND MESSAGE
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobCard;