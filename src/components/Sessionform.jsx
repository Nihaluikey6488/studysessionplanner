import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { SessionContext } from "../context/SessionContext";

const defaultFormValues = {
  topic: "",
  subject: "",
  duration: "",
  priority: "",
  date: "",
};

const Sessionform = () => {
  const { addSession } = useContext(SessionContext);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: defaultFormValues,
  });

  const onSubmit = (data) => {
    addSession(data);
    reset(defaultFormValues);
  };

  return (
    <div className="w-full flex justify-center">
      <div className="w-[45%] p-4 rounded-2xl h-100 bg-white shadow-2xl">
        <form onSubmit={handleSubmit(onSubmit)}>
          <h1 className="text-center font-medium">Study Planner</h1>
          <div className="mt-5 flex flex-col gap-5">
            <div>
              <input
                type="text"
                placeholder="Topic"
                className="w-full bg-[#F7F7F7] py-1 px-3 text-md border-1 border-gray-200 rounded-md outline-gray-400/40 shadow-2xl"
                {...register("topic", { required: "Topic is required" })}
              />
              {errors.topic && <p className="text-red-500 text-sm">{errors.topic.message}</p>}
            </div>
            <div>
              <select
                className="w-full bg-[#F7F7F7] py-1 px-3 text-md border-1 border-gray-200 rounded-md outline-gray-400/40 shadow-2xl"
                {...register("subject", { required: "Subject is required" })}
              >
                <option value="">Select Subject</option>
                <option value="dsa">DSA</option>
                <option value="webdev">Web Dev</option>
                <option value="dbms">DBMS</option>
                <option value="os">OS</option>
                <option value="other">Other</option>
              </select>
              {errors.subject && <p className="text-red-500 text-sm">{errors.subject.message}</p>}
            </div>
            <div>
              <input
                type="number"
                placeholder="Duration (hours)"
                className="w-full bg-[#F7F7F7] py-1 px-3 text-md border-1 border-gray-200 rounded-md outline-gray-400/40 shadow-2xl"
                {...register("duration", { required: "Duration is required", min: 1 })}
              />
              {errors.duration && <p className="text-red-500 text-sm">{errors.duration.message}</p>}
            </div>
            <div>
              <select
                className="w-full bg-[#F7F7F7] py-1 px-3 text-md border-1 border-gray-200 rounded-md outline-gray-400/40 shadow-2xl"
                {...register("priority", { required: "Priority is required" })}
              >
                <option value="">Select Priority</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              {errors.priority && <p className="text-red-500 text-sm">{errors.priority.message}</p>}
            </div>
            <div>
              <label className="text-md pl-3">Select Date</label>
              <input
                type="date"
                className="w-full bg-[#F7F7F7] py-1 px-3 text-md border-1 border-gray-200 rounded-md outline-gray-400/40 shadow-2xl"
                {...register("date", { required: "Date is required" })}
              />
              {errors.date && <p className="text-red-500 text-sm">{errors.date.message}</p>}
            </div>
            <button
              type="submit"
              className="bg-black py-1 text-white rounded cursor-pointer active:scale-98"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Sessionform;
