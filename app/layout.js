"use client"
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { store } from "@/redux/store";
import { Provider, useDispatch } from "react-redux";
import { ToastContainer } from "react-toastify";
import Cookies from 'js-cookie';
import { useEffect } from "react";
import { user } from "@/redux/slices/userSlice";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({ children }) {

  function GetData() {

    const dispatch = useDispatch()

    useEffect(() => {

      const fetchData = async () => {

        const userCookies = Cookies.get("user")

        if (userCookies) {

          const userData = JSON.parse(userCookies)

          dispatch(user(userData))

        }

      }

      fetchData()
    }, [dispatch])

    return null
  }

  return (

    <Provider store={store}>
      <GetData />
      <html lang="en">
        <body className={`${geistSans.variable} ${geistMono.variable}`}>
          <ToastContainer />
          {children}
        </body>
      </html>
    </Provider>

  );
}
