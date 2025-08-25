import connection from "@/app/lib/moongose";
import events from "@/app/models/events";
import { NextResponse } from "next/server";

export async function POST(req, res) {
  try {
    await connection();
    const { date, time, event } = await req.json();
    const newevent = new events({ date, time, event });
    await newevent.save();
    return NextResponse.json({ message: "Complain submitted successfully" });
  } catch (error) {
    console.log(error);
  }
}

export async function GET(req, res) {
  try {
    await connection();
    const data = await events.find();
    return NextResponse.json(data);
  } catch (error) {
    console.log(error);
  }
}