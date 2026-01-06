"use client"
import Cookies from "js-cookie";
import styles from "./page.module.css";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";

export default function Home() {


  const { user } = useSelector(state => state.user)

  const logout = () => {
    Cookies.remove("user")
    window.location.reload()
  }

  return (
    <div className="m-10 t-10">
      <h1 className="font-bold">Name : {user.name}</h1>
      <h2 className="h2">Mobile No. : {user.mobile}</h2>
      <button onClick={logout} className="text-red-500">Logout</button>
    </div>
  );
}
