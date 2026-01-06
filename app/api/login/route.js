import '@/database/connection'
import Users from '@/model/users.Model';
import chalk from 'chalk';
import { NextResponse } from 'next/server';


export const POST = async (req) => {
    try {

        const data = await req.json()

        const user = await Users.findOne({ mobile: data.mobile })

        if (data.password === user.password) {
            return NextResponse.json({ message: "User Login Successfully", user }, { status: 202 })
        }
        return NextResponse.json({ message: "User invalid", user }, { status: 401 })

    } catch (error) {
        console.log(chalk.bgRed.bold(error.message));
        return NextResponse.json(error, { status: 500 })
    }
}