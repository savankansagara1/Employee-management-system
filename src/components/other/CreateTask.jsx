import { useContext, useState } from "react";
import React from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {

    const [userData,setUserData] = useContext(AuthContext);
  

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [asignto, setAsignto] = useState("");
  const [category, setCategory] = useState("");
  const [taskDescription, setTaskDescription] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    // Create the new task object
    const task = {
      title: taskTitle,
      date: taskDate,
      category,
      description: taskDescription,
      active: false,
      newTask: true,
      completed: false,
      failed: false,
    };

    // Find and update the employee
    const updatedEmployees = userData.employees.map((elem) => {
      if (asignto === elem.firstName) {
        return {
          ...elem,
          tasks: [...elem.tasks, task],
          taskCount: {
            ...elem.taskCount,
            newTask: elem.taskCount.newTask + 1,
          },
        };
      }
      return elem;
    });

    // Update state and localStorage
    setUserData({ ...userData, employees: updatedEmployees });
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    // Reset form fields
    setTaskDate("");
    setTaskTitle("");
    setAsignto("");
    setCategory("");
    setTaskDescription("");
  };
  return (
    <div className="p-5 bg-[#1c1c1c] mt-7 rounded">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex flex-wrap w-full  rounded-lg p-8 items-start justify-between"
      >
        <div className="w-1/2 pr-8 space-y-6">
          <div>
            <h3 className="text-gray-200 mb-2">Task Title</h3>
            <input
              value={taskTitle}
              onChange={(e) => {
                setTaskTitle(e.target.value);
              }}
              type="text"
              placeholder="Make a UI design"
              className="w-full px-4 py-2 rounded bg-gray-1000 text-gray-100 placeholder-gray-500 border border-gray-700"
            />
          </div>
          <div>
            <h3 className="text-gray-200 mb-2">Date</h3>
            <input
              value={taskDate}
              onChange={(e) => {
                setTaskDate(e.target.value);
              }}
              type="date"
              placeholder="dd/mm/yyyy"
              className="w-full px-4 py-2 rounded bg-gray-1000 text-gray-100 placeholder-gray-500 border border-gray-700"
            />
          </div>
          <div>
            <h3 className="text-gray-200 mb-2">Assign To</h3>
            <input
              value={asignto}
              onChange={(e) => {
                setAsignto(e.target.value);
              }}
              type="text"
              placeholder="employee name"
              className="w-full px-4 py-2 rounded bg-gray-1000 text-gray-100 placeholder-gray-500 border border-gray-700"
            />
          </div>
          <div>
            <h3 className="text-gray-200 mb-2">Category</h3>
            <input
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
              }}
              type="text"
              placeholder="design, dev, etc"
              className="w-full px-4 py-2 rounded bg-gray-1000 text-gray-100 placeholder-gray-500 border border-gray-700"
            />
          </div>
        </div>
        <div className="w-1/2 space-y-6">
          <div>
            <h3 className="text-gray-200 mb-2">Description</h3>
            <textarea
              value={taskDescription}
              onChange={(e) => {
                setTaskDescription(e.target.value);
              }}
              type="text"
              cols={30}
              rows={7}
              placeholder="Enter task description"
              className="w-full px-4 py-2 rounded bg-gray-1000 text-gray-100 placeholder-gray-500 border border-gray-700 resize-none"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-green-500 text-white rounded mt-4 hover:bg-green-600 transition"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
