import '@/database/connection'

import Users from '@/model/users.Model';
import chalk from 'chalk';
import { NextResponse } from "next/server"


export const POST = async (req) => {
    try {

        const data = await req.json();

        const existUser = await Users.findOne({ mobile: data.mobile })

        if(existUser){
             return NextResponse.json({ message: "User Already Registered successfully", existUser }, { status: 401 })
        }

        const newUser = await Users(data)

        const user = await newUser.save()

        return NextResponse.json({ message: "User Registered successfully", user }, { status: 200 })

    } catch (error) {
        console.log(chalk.bgRed.bold(error.message));
        return NextResponse.json(error, { status: 500 })
    }
}