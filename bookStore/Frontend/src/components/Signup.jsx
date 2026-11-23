import React from 'react'
import { Link, Navigate, replace, useLocation, useNavigate } from "react-router";
import Login from './Login';
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from 'react-hot-toast';



function Signup() {
  

  const location = useLocation();
  const navigate= useNavigate();
  const from = location.state?.from?.pathname || "/"




   const {
     register,
     handleSubmit,
     formState: { errors },
   } = useForm();
   const onSubmit = async (data)=>{
    const userInfo={
      fullname:data.fullname,
      email:data.email,
      password:data.password
    }
    // console.log(data);
   await axios.post("http://localhost:4001/user/signup",userInfo)
   .then((res)=>{
      // console.log(res.data)
      if(res.data){
        toast.success("Signup successfully");
        document.getElementById("my_modal_33").close();
        setTimeout(() => { 
          window.location.reload();
          localStorage.setItem("Users", JSON.stringify(res.data.user));
        }, 1000);


        navigate(from, { replace: true });
        
      }
      // localStorage.setItem("Users",JSON.stringify(res.data.user));
    }).catch((err)=>{
      if(err.response){
        console.log(err);
       
        toast.error("Error:" + err.response.data.message);
      }
    });
   };
   
    // => console.log(data);
  return (
    <div>

      <dialog id="my_modal_33" className="modal">
              
              <div className="modal-box flex  dark:bg-slate-900 dark:text-white">
                <form onSubmit={handleSubmit(onSubmit)} method="dialog">
           
                  <Link
                    to="/"
                    className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 dark:bg-slate-900 dark:text-white "
                    onClick={() => document.getElementById("my_modal_33").close()}
                  >
                    ✕
                  </Link>
      
                  <h3 className="font-bold text-lg">Sign up</h3>

              <div className="mt-4 space-y-2">
                <span>Name</span>
                <br />
                <input
                  type="text"
                  placeholder="Enter your fullname"
                  className="w-full py-1 px-3 border rounded-md outline-none dark:bg-slate-900 dark:text-white"
                  {...register("fullname", { required: true })}
                />
                <br />
                {errors.fullname && (
                  <span className="text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </div>
              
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
                  <button className="bg-pink-500 mr-10 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200">
                  Signup
                </button>
                    
                  </div>
                </form>
              </div>
            </dialog>



      {/* <div className="flex h-screen items-center justify-center dark:bg-gray-700 dark:text-white">
        <div className="w-[600px] ">
          <div className="modal-box flex dark:bg-slate-900 dark:text-white ">
            <form onSubmit={handleSubmit(onSubmit)} method="dialog">
              
              <Link
                to="/"
                className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
              >
                ✕
              </Link>

              <h3 className="font-bold text-lg">Signup</h3>
             
              <div className="mt-4 space-y-2">
                <span>Name</span>
                <br />
                <input
                  type="text"
                  placeholder="Enter your fullname"
                  className="w-full py-1 px-3 border rounded-md outline-none dark:bg-slate-900 dark:text-white"
                  {...register("fullname", { required: true })}
                />
                <br />
                {errors.fullname && (
                  <span className="text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </div>
              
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
                <button className="bg-pink-500 mr-10 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200">
                  Signup
                </button>
                <p className="mt-5 mr-1 flex justify-end">
                  Have account?{" "}
                  <Link
                    to={"/"}
                    className="underline text-blue-500 cursor-pointer"
                   
                  >
                    login
                  </Link>{" "}
                  <Login />
                </p>
              </div>
            </form>
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default Signup