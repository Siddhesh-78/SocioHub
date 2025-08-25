"use client";
import React from "react";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

const page = () => {
  const { data: session } = useSession();
  const [event, setevent] = useState([]);
  const [admin, setadmin] = useState([]);

  if (!session) {
    const router = useRouter();
    router.push("/login");
  }

  const fetchdata = async () => {
    try {
      const data = await axios.get("api/event");
      setevent(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchadmin = async () => {
    try {
      const response = await axios.get("/api/admin");
      console.log(response.data); 
      setadmin(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchadmin();
  }, []);

  useEffect(() => {
    fetchdata();
  }, []);

  const services = [
    {
      id: 1,
      title: "Bathroom Leak",
      status: "Pending",
      requestedOn: "2025-08-04",
      description: "Leak under the sink in the common bathroom.",
    },
    {
      id: 2,
      title: "Light Repair",
      status: "Resolved",
      requestedOn: "2025-08-02",
      description: "Living room ceiling light was flickering.",
    },
    {
      id: 3,
      title: "Water Tank Cleaning",
      status: "Pending",
      requestedOn: "2025-08-05",
      description: "Request to schedule cleaning of overhead water tank.",
    },
    {
      id: 4,
      title: "Lift Not Working",
      status: "Resolved",
      requestedOn: "2025-08-01",
      description: "Lift in Block B was stuck between floors.",
    },
  ];

  return (
    <>
      <p className="text-center text-gray-800 text-sm w-[60%] mx-auto mt-5">
        Welcome to your Society Management Dashboard. Stay informed about
        important notices, track pending maintenance tasks, and raise service
        requests conveniently from one place. This centralized view helps ensure
        smooth functioning and communication within your society.
      </p>

      <h1 className="text-3xl font-light text-center mt-10">
        1. Notices & Maintenance
      </h1>
      <div className="flex justify-center w-[100%] m-auto gap-5 ">
        <div className="left w-[40%] mt-5 bg-purple-100 rounded-2xl">
          <h2 className="text-2xl text-center p-5">Upcoming Events</h2>
          <hr />
          <ol className="overflow-y-scroll h-[50vh] p-[10px] text-center font-medium">
            {event.length === 0 ? (
              <li>No Upcoming Events</li>
            ) : (
              event.map((events) => {
                return (
                  <>
                    <div
                      key={events._id}
                      className="flex justify-between items-center bg-white shadow-md rounded-xl p-4 mb-3 hover:shadow-lg transition"
                    >
                      <p className="text-sm font-medium text-gray-600 w-1/3 text-center">
                        {events.date}
                      </p>
                      <p className="text-sm font-medium text-gray-600 w-1/3 text-center">
                        {events.time}
                      </p>
                      <p className="text-sm font-semibold text-purple-600 w-1/3 text-center">
                        {events.event}
                      </p>
                    </div>
                  </>
                );
              })
            )}
          </ol>
        </div>
        <div className="right w-[40%] mt-5 bg-purple-100 rounded-2xl">
          <h2 className="text-2xl text-center p-5 ">Maintenance Due</h2> <hr />
          <ol className="overflow-y-scroll h-[50vh] p-[10px] text-center font-medium ">
            {admin.length === 0 ? (
              <li>No Maintenance Due</li>
            ) : (
              admin.map((item) => {
                return (
                  <>
                  <div key={item.id}
                   className="flex justify-between items-center bg-white shadow-md rounded-xl p-4 mb-3 hover:shadow-lg transition"
                  >
                  <p className="text-center items-center">{item.message}</p>
                  </div>
                  </>
                )
              }
            )
            )}
          </ol>
        </div>
      </div>

      <h1 className="text-3xl font-light text-center mt-10">
        2. Services Request
      </h1>

      <div className="w-[60%] mx-auto mt-6 flex items-center space-x-2 bg-white border-l-4 border-yellow-400 rounded-2xl shadow-md px-4 py-3">
        <input
          type="text"
          placeholder="Add a service request regarding to society..."
          className="flex-grow p-2 text-sm focus:outline-none rounded-md border border-gray-300 focus:ring-2 focus:ring-purple-300"
        />
        <button className="bg-purple-500 text-white font-semibold px-5 py-2 rounded-md transition-all duration-200">
          Add
        </button>
      </div>

      {services.map((service) => {
        return (
          <div
            key={service.id}
            className="w-[60%] mx-auto mt-4 bg-white rounded-lg shadow-md px-6 py-4 flex justify-between items-center border-l-4 
                border-yellow-400 hover:shadow-lg transition-all duration-300"
          >
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                {service.title}
              </h3>
              <p className="text-sm text-gray-600">{service.description}</p>
            </div>

            <span
              className={`text-sm font-medium px-3 py-1 rounded-full 
                    ${
                      service.status === "Pending"
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-green-100 text-green-600"
                    }`}
            >
              {service.status}
            </span>
          </div>
        );
      })}

      <h1 className="text-3xl font-light text-center mt-10">
        3. Complains & Events
      </h1>
      <div className="w-[60%] mx-auto mt-10 flex justify-center gap-3">
        <Link href="/complain">
          <button className="bg-purple-500 text-white font-semibold px-5 py-2 rounded-md transition-all duration-200">
            Put Complains here
          </button>
        </Link>
        <Link href="/events">
          <button className="bg-purple-500 text-white font-semibold px-5 py-2 rounded-md transition-all duration-200">
            Put Upcoming Events here
          </button>
        </Link>
      </div>
    </>
  );
};

export default page;
