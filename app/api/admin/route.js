import connection from "@/app/lib/moongose";
import admin from "@/app/models/admin";
import { NextResponse } from "next/server";

export async function POST(req, res) {
    try {
        await connection();
        const { name, email, message } = await req.json();
        const newadmin = new admin({ name, email, message });
        await newadmin.save();
        return NextResponse.json({ message: "Maintanance submitted successfully" });
    } catch (error) {
        console.log(error);
    }
}


export async function GET(req, res) {
    try {
        await connection();
        const data = await admin.find();
        return NextResponse.json(data);
    } catch (error) {
        console.log(error);
    }
}