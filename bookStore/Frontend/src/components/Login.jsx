import React from "react";
import { Link } from "react-router";

import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import Signup from "./Signup";


function Login() {
 const {
   register,
   handleSubmit,
   formState: { errors },
 } = useForm();
 const onSubmit = async (data) => {
  const userInfo={
     
      email:data.email,
      password:data.password
    }
    // console.log(data);
   await axios.post("http://localhost:4001/user/login",userInfo)
   .then((res)=>{
      // console.log(res.data)
      if(res.data){
        
        toast.success("LoggedIn successfully");
         document.getElementById("my_modal_3").close();
        setTimeout(() => { 
          window.location.reload();
          localStorage.setItem("Users", JSON.stringify(res.data.user));
        }, 1000);
        
      }
      
    }).catch((err)=>{
      if(err.response){
        console.log(err);
       
        toast.error("Error:" + err.response.data.message);
        setTimeout(() => {}, 2000);

      }
    });
   
 }


  return (
    <div >  
      <dialog id="my_modal_3" className="modal">
        
        <div className="modal-box flex  dark:bg-slate-900 dark:text-white">
          <form onSubmit={handleSubmit(onSubmit)} method="dialog">
     
            <Link
              to="/"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 dark:bg-slate-900 dark:text-white "
              onClick={() => document.getElementById("my_modal_3").close()}
            >
              ✕
            </Link>

            <h3 className="font-bold text-lg">Login</h3>
    
            <div className="mt-4 space-y-2">
              <span>Email</span>
              <br />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full py-1 px-3 border rounded-md outline-none dark:bg-slate-900 dark:text-white"
                {...register("email", { required: true })}
              />
              <br />
              {errors.email && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>
           
            <div className="mt-4 space-y-2">
              <span>Password</span>
              <br />
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full py-1 px-3 border rounded-md outline-none dark:bg-slate-900 dark:text-white"
                {...register("password", { required: true })}
              />
              <br />
              {errors.password && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>
           
            <div className="flex-col justify-around mt-4">
              <button  className="bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200">
                Login
              </button>
              <span className="mt-5 mr-1 flex justify-end">
                Not registered?{" "}
                <div>
                                <a
                                  className="underline text-blue-500 cursor-pointer"
                                  onClick={() =>
                                  { 
                                    document.getElementById("my_modal_3").close();
                                  
                                   
                                    setTimeout(() => { document.getElementById("my_modal_33").showModal(); }, 150);

                                  }
                                  }
                                >
                                  Signup
                                </a>
                                <Signup />
                              </div>


                {/* <Link
                  to="/signup"
                  className="underline text-blue-500 cursor-pointer"
                >
                  Signup
                </Link>{" "} */}
              </span>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}

export default Login;
