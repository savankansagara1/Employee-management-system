import React from 'react'

const AcceptTask = ({data, idx, setUserData, userData, employeeName}) => {
  const handleStatusChange = (status) => {
    // Find and update the employee and their tasks
    const updatedEmployees = userData.employees.map(emp => {
      if(emp.firstName === employeeName) {
        // Update the task
        const updatedTasks = emp.tasks.map((task, i) => {
          if(i === idx) {
            return {
              ...task,
              active: false,
              completed: status === 'completed',
              failed: status === 'failed',
              newTask: false
            };
          }
          return task;
        });
        // Update taskCount
        let {active, completed, failed, newTask} = emp.taskCount;
        active = active > 0 ? active - 1 : 0;
        if(status === 'completed') completed += 1;
        if(status === 'failed') failed += 1;
        newTask = newTask > 0 ? newTask - 1 : 0;
        return {
          ...emp,
          tasks: updatedTasks,
          taskCount: {active, completed, failed, newTask}
        };
      }
      return emp;
    });
    setUserData(prev => ({...prev, employees: updatedEmployees}));
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
  };
  return (
  <div className="flex-shrink-0 h-full w-[90vw] max-w-xs sm:max-w-sm md:max-w-md lg:max-w-xs p-4 sm:p-5 bg-red-400 rounded-xl">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-600 text-sm px-3 py-1 rounded ">{data.category}</h3>
          <h4 className="text-sm">{data.date}</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold ">{data.title}</h2>
        <p className="text-sm mt-2">
          {data.description}
        </p>
        <div className='flex justify-between mt-4 '>
        <button className='bg-green-500 py-1 px-2 text-sm' onClick={()=>handleStatusChange('completed')}>Mark as completed</button>
        <button  className='bg-red-500 py-1 px-2 text-sm' onClick={()=>handleStatusChange('failed')}>Mark as failed</button>
        </div>
      </div>
  )
}

export default AcceptTask

