import connection from "@/app/lib/moongose";
import user from "@/app/models/user";
import { NextResponse } from "next/server";



export async function POST(req, res) {
    try {
        await connection()
        const {title, description} = await req.json()
        const newuser = new user({title, description})
        await newuser.save()
        return NextResponse.json({message: "Complain submitted successfully"})
    } catch (error) {
        console.log(error);
    }
}

export async function GET(req, res) {
    try {
        await connection()
        const data = await user.find()
        return NextResponse.json(data)
    } catch (error) {
        console.log(error);
    }
}