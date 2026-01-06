"use client"
import { userRegistration } from '@/redux/actions/userAction';
import { user } from '@/redux/slices/userSlice';
import React, { useState } from 'react';
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';

export default function page() {


  const [registrationData, setRegistrationData] = useState({
    name: "",
    mobile: "",
    password: "",
    cPassword: "",
    referrals: ""
  })

  const [showPassword, setShowPassword] = useState(false);

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  }

  const handleRegistrationData = (e) => {
    setRegistrationData({ ...registrationData, [e.target.name]: e.target.value })
  }

  const [matchPassword, setMatchPassword] = useState(true);

  const handleMatchPassword = () => {

    if (registrationData.password === registrationData.cPassword) {
      setMatchPassword(true);
    } else {
      setMatchPassword(false);
    }

  }


  const handleRegistration = async (event) => {

    event.preventDefault();


    if (matchPassword) {

      if (registrationData.referrals === "") {
        delete registrationData.referrals
      }

      const userData = await userRegistration(registrationData)

      if (userData) {
        setRegistrationData({
          name: "",
          mobile: "",
          password: "",
          cPassword: "",
          referrals: ""
        })
      }

    }

  }

  return (
    <div>

      <form onSubmit={handleRegistration} className='mx-auto my-20 w-96 lg:w-1/3 border-2 border-secondary rounded-lg'>
        <legend className='text-center bg-primary p-1 font-bold text-xl rounded-t-md'>Registration</legend>
        <fieldset className='p-5'>
          <div className='grid items-center mb-3'>
            <label className='font-bold ' htmlFor="name">Name</label>
            <input type="text" id='name' name='name' className='border-2 border-secondary shadow-md py-1 px-2 focus:outline-none rounded focus:border-primary' value={registrationData.name} onChange={handleRegistrationData} required />
          </div>
          <div className='grid items-center mb-3'>
            <label className='font-bold ' htmlFor="mobile">Mobile No. </label>
            <input type="tel" id='mobile' name='mobile' className='border-2 border-secondary shadow-md py-1 px-2 focus:outline-none rounded focus:border-primary' value={registrationData.mobile} onChange={handleRegistrationData} />
          </div>
          <div className='grid items-center mb-3'>
            <label className='font-bold ' htmlFor="password">Password</label>
            <div className='relative'>
              <input type={showPassword ? "text" : "password"} id='password' name='password' className='border-2 border-secondary shadow-md py-1 px-2 pr-10 w-full focus:outline-none rounded  focus:border-primary  lg:col-span-full' value={registrationData.password} onChange={handleRegistrationData} />
              {
                showPassword ? <IoMdEye size={30} className='absolute inset-y-0.5 right-1 cursor-pointer' onClick={handleShowPassword} /> : <IoMdEyeOff size={30} className='absolute inset-y-0.5 right-1 cursor-pointer' onClick={handleShowPassword} />
              }

            </div>
          </div>
          <div className='grid items-center mb-3'>
            <label className='font-bold ' htmlFor="cPassword">Conform Password</label>
            <div className='relative'>
              <input type={showPassword ? "text" : "password"} id='cPassword' name='cPassword' className={`border-2 ${matchPassword ? "border-secondary" : "border-red-500"} shadow-md py-1 px-2 pr-10 w-full focus:outline-none rounded focus:border-primary lg:col-span-full`} value={registrationData.cPassword} onChange={handleRegistrationData} onBlur={handleMatchPassword} />
              {
                showPassword ? <IoMdEye size={30} className='absolute inset-y-0.5 right-1 cursor-pointer' onClick={handleShowPassword} /> : <IoMdEyeOff size={30} className='absolute inset-y-0.5 right-1 cursor-pointer' onClick={handleShowPassword} />
              }

            </div>
          </div>

          <div className='grid items-center mb-3'>
            <label className='font-bold ' htmlFor="mobile">Referral </label>
            <input type="tel" id='referrals' name='referrals' className='border-2 border-secondary shadow-md py-1 px-2 focus:outline-none rounded focus:border-primary' value={registrationData.referral} onChange={handleRegistrationData} />
          </div>

          <div className='text-center mt-5'>
            <button type='submit' className='bg-primary text-white py-1.5 px-10 rounded-lg font-bold cursor-pointer hover:scale-105 hover:text-secondary'>Login</button>
          </div>

        </fieldset>
      </form>

    </div>
  )
}
