import axios from "@/helper/axiosConfig"
import { toast } from "react-toastify"


export const userRegistration = async (userData) => {
    try {

        const { data } = await axios.post('/api/registration', userData)

        toast.success(data.message, {
            position: "top-center"
        })

        return data.user

    } catch (error) {
        toast.error(error.response.data.message, {
            position: "top-center"
        })

        return null
    }
}

export const userLogin = async (userData) => {
    try {

        const { data } = await axios.post('/api/login', userData)

        toast.success(data.message, {
            position: "top-center"
        })

        return data.user

    } catch (error) {
        toast.error(error.response.data.message, {
            position: "top-center"
        })

        return null
    }
}
