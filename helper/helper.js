
import { verify } from 'jsonwebtoken';


export const jwtVerifyToken = (token) => {
    try {

        const data = verify(token, process.env.TOKEN_SECRET_KEY)

        if (data) {
            return true
        }

    } catch (error) {
        console.log(error)
        return false
    }
}
