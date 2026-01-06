
"use client"
import { userLogin } from '@/redux/actions/userAction';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import React, { useState } from 'react'
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { useDispatch } from 'react-redux';
import { user } from "@/redux/slices/userSlice";


export default function page() {
    const dispatch = useDispatch()

    const [loginData, setLoginData] = useState({
        mobile: "",
        password: ""
    })

    const handleLoginData = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value })
    }

    const [showPassword, setShowPassword] = useState(false);

    const handleShowPassword = () => {
        setShowPassword(!showPassword);
    }


    const login = async (e) => {
        e.preventDefault()
        const userData = await userLogin(loginData)
        if (userData) {
          
            Cookies.set('user', JSON.stringify(userData), { secure: true });
            dispatch(user(userData))
            window.location.replace("/")
        }


        setLoginData({
            mobile: "",
            password: ""
        })

    }


    return (
        <div>

            <form onSubmit={login} className='mx-auto my-20 w-96 lg:w-1/3 border-2 border-secondary rounded-lg'>
                <legend className='text-center bg-primary p-1 font-bold text-xl rounded-t-md'>Login</legend>
                <fieldset className='p-5'>
                    <div className='grid items-center mb-3'>
                        <label className='font-bold ' htmlFor="mobile">Username</label>
                        <input type="text" id='mobile' name='mobile' className='border-2 border-secondary shadow-md py-1 px-2 focus:outline-none rounded focus:border-primary' value={loginData.mobile} onChange={handleLoginData} />
                    </div>
                    <div className='grid items-center mb-3'>
                        <label className='font-bold ' htmlFor="password">Password</label>
                        <div className='relative'>
                            <input type={showPassword ? "text" : "password"} id='password' name='password' className='border-2  border-secondary shadow-md py-1 px-2 pr-10 w-full focus:outline-none rounded focus:border-primary lg:col-span-full' value={loginData.password} onChange={handleLoginData} />
                            {
                                showPassword ? <IoMdEye size={30} className='absolute inset-y-0.5 right-1 cursor-pointer' onClick={handleShowPassword} /> : <IoMdEyeOff size={30} className='absolute inset-y-0.5 right-1 cursor-pointer' onClick={handleShowPassword} />
                            }

                        </div>


                    </div>
                    <div className='text-center mt-5'>
                        <button type='submit' className='bg-primary text-white py-1.5 px-10 rounded-lg font-bold cursor-pointer hover:scale-105 hover:text-secondary'>Login</button>
                    </div>


                </fieldset>
            </form>

        </div>
    )
}
