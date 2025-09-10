import React from "react";

const TaskListNumbers = ({data}) => {
  return (
    <div className="flex screen justify-between gap-5 mt-10">
      <div className="rounded-xl w-[45%] px-9 py-6 bg-red-400 ">
        <h2 className="text-2xl  font-semibold">{data.taskCount.active}</h2>
        <h2 className="text-xl  font-semibold">New Task</h2>
      </div>
      <div className="rounded-xl w-[45%] px-9 py-6 bg-blue-400 ">
        <h2 className="text-2xl  font-semibold">{data.taskCount.newTask}</h2>
        <h2 className="text-xl  font-semibold">In Progress</h2>
      </div>
      <div className="rounded-xl w-[45%] px-9 py-6 bg-green-400 ">
        <h2 className="text-2xl  font-semibold">{data.taskCount.completed}</h2>
        <h2 className="text-xl  font-semibold">Completed</h2>
      </div>
      <div className="rounded-xl w-[45%] px-9 py-6 bg-yellow-400 ">
        <h2 className="text-2xl  font-semibold">{data.taskCount.failed}</h2>
        <h2 className="text-xl  font-semibold">Pending</h2>
      </div>
    </div>
  );
};

export default TaskListNumbers;
