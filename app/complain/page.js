"use client";
import React, { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";

const Complain = () => {
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = useForm();

  const [date, setdate] = useState("");
  const [time, settime] = useState("");
  const [title, settitle] = useState("");
  const [description, setdescription] = useState("");
  const [complain, setcomplain] = useState([]);

  useEffect(() => {
    const date = new Date();
    const updatedate = date.toDateString();
    setdate(updatedate);
  });

  useEffect(() => {
    setTimeout(() => {
      const timenow = new Date();
      const updatetime = timenow.toTimeString();
      settime(updatetime);
    }, 1000);
  });

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await axios.post("/api/users", { title, description });
      settitle("");
      setdescription("");
      fetchdata();
    } catch (error) {
      console.log(error);
    }
  };

  const fetchdata = async () => {
    try {
      const res = await axios.get("/api/users");
      setcomplain(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchdata();
  }, []);

  return (
    <>
      <div className="min-h-screen py-10 px-4">
        <h1 className="text-2xl  mt-4 text-center">{date}</h1>
        <h1 className="text-2xl  mb-4 text-center">{time}</h1>
        <div className="max-w-xl mx-auto bg-purple-50 p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-light mb-4 text-center">
            Submit a Complaint
          </h2>
          <form className="space-y-4" onSubmit={handlesubmit}>
            <input
              type="text"
              onChange={(e) => {
                settitle(e.target.value);
              }}
              name="title"
              value={title}
              placeholder="Complaint Title"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-300 focus:outline-none text-sm"
            />

            <textarea
              name="description"
              onChange={(e) => {
                setdescription(e.target.value);
              }}
              value={description}
              placeholder="Complaint Description"
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-300 focus:outline-none text-sm resize-none"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-purple-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-purple-700 transition"
            >
              Submit
            </button>
          </form>
        </div>

        <h2 className="text-2xl font-light mt-10 mb-4 text-center">
          The Complaints will be displayed here
        </h2>

        {complain.map((c) => (
          <div key={c._id} className="bg-white p-6 rounded-xl shadow-lg mb-4">
            <h3 className="text-lg font-semibold mb-2">{c.title}</h3>
            <p className="text-gray-600">{c.description}</p>
          </div>
        ))}

        <div className="mt-10 w-[80%] m-auto"></div>
      </div>
    </>
  );
};

export default Complain;
