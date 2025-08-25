"use client";
import React from "react";
import { useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import axios from "axios";
import { useRouter } from "next/router";

const Events = () => {

  const { data: session } = useSession();
  const [date, setdate] = useState("");
  const [time, settime] = useState("");
  const [event, setevent] = useState("");

// if (!session) {
//     const router = useRouter();
//     router.push("/login");
//   }

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await axios.post("/api/event", { date, time, event });
      setdate("");
      settime("");
      setevent("");
    } catch (error) {
      console.log(error, "error");
    }
  };

  return (
    <>
      <h1 className="text-2xl font-semibold text-center mt-8">
        Put The Upcoming{" "}
        <span className="text-purple-600 font-bold">Events</span> Of Your
        Society
      </h1>

      <div className="min-h-screen flex items-start justify-center mt-8">
        <div className="w-full max-w-lg bg-white shadow-lg rounded-2xl p-6">
          <form className="space-y-5" onSubmit={handlesubmit}>
            {/* Date */}
            <div className="flex flex-col">
              <label
                htmlFor="date"
                className="mb-1 text-sm font-medium text-gray-700"
              >
                Date
              </label>
              <input
                value={date}
                type="date"
                id="date"
                name="date"
                onChange={(e) => {
                  setdate(e.target.value);
                }}
                className="rounded-lg border border-gray-300 px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>

            {/* Time */}
            <div className="flex flex-col">
              <label
                htmlFor="time"
                className="mb-1 text-sm font-medium text-gray-700"
              >
                Time
              </label>
              <input
                type="time"
                id="time"
                name="time"
                value={time}
                onChange={(e) => {
                  settime(e.target.value);
                }}
                className="rounded-lg border border-gray-300 px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>

            {/* Event */}
            <div className="flex flex-col">
              <label
                htmlFor="event"
                className="mb-1 text-sm font-medium text-gray-700"
              >
                Event
              </label>
              <textarea
                value={event}
                id="event"
                name="event"
                rows="4"
                onChange={(e) => {
                  setevent(e.target.value);
                }}
                className="rounded-lg border border-gray-300 px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none"
                placeholder="Describe the event..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-purple-600 text-white font-semibold py-2 rounded-lg shadow-md hover:bg-purple-700 transition"
            >
              Add Event
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Events;
