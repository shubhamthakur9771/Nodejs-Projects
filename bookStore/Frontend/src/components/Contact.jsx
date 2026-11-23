import React, { useState } from "react";
import "./Contact.css"
import toast from "react-hot-toast";
import Navbar from './Navbar';


import { useNavigate } from 'react-router-dom'

function Contact  ()  {
  
 
  const [isLoading, setIsLoading] = useState(false);




  const navigate = useNavigate();
    const handleRedirect = () => {
      navigate('/');
       // Navigate to the '/about' route
    };
    
    const onSubmit = async (event) => {
      event.preventDefault();
      setIsLoading(true);
      const formData = new FormData(event.target);

      formData.append("access_key", "0f7c267a-f284-4c82-be50-2e839ee3d438");

      const object = Object.fromEntries(formData);
      const json = JSON.stringify(object);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      }).then((res) => res.json());

      

      if (res.success) {
        setTimeout(() => {
          setIsLoading(false);
          // alert('Form Submitted');
        }, 2000);
        toast.success("Message sent successfully!");
        handleRedirect();
        // Swal.fire({
        //   title: "Success",
        //   text: "Message sent successfully!",
        //   icon: "success",
        // }); 
      };
      
    };
  return (
   <div className="dark:bg-slate-900 dark:text-white p-2" >
     <Navbar/>

     <section className="contact  ">
    
       
    <form onSubmit={onSubmit}>
   
      <div className="flex items-center justify-end ">
      {/* Heading */}
      

      {/* Button */}
      <button className="btn btn-square"
      onClick={handleRedirect}
      >
<svg
  xmlns="http://www.w3.org/2000/svg"
  className="h-6 w-6"
  fill="none"
  viewBox="0 0 24 24"
  stroke="currentColor">
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    d="M6 18L18 6M6 6l12 12"/>
</svg>
</button>

    </div>
     
      <h2 className="text-pink-500">We’d Love to Hear From You!</h2>
      <div className="input-box">
        <label>Full name</label>
        <input
        name="name"
          type="text"
          className="field"
          placeholder="Enter your name"
          required
        />
      </div>
      <div className="input-box">
        <label> Email address </label>
        <input
        name="email"
          type="email"
          className="field"
          placeholder="Enter your email"
          required
        />
      </div>
      <div className="input-box">
        <label>Your Message </label>
        <textarea
          name="message"
          placeholder="Enter your message"
          required
          className="field mess"
        ></textarea>
      </div>
      <button 
      disabled={isLoading}
      
       type="submit"
       className="w-full  bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200 cursor-pointer  flex justify-center items-center"
      
       >
         {isLoading ? (
          <div className="w-5 h-5 border-4 border-t-transparent border-white border-solid rounded-full animate-spin"></div>
        ) :
        
        ("Send Message")}
        </button>
    </form>

    
   
  </section>
   </div>
  );
  
  
};

export default Contact;
