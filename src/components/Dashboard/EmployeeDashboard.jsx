import React, { useContext } from 'react';
import Headers from '../other/Header';
import TaskListNumbers from '../other/TaskListNumbers';
import TaskList from '../TaskList/TaskList';
import PropTypes from 'prop-types';
import { AuthContext } from '../../context/AuthProvider';

const EmployeeDashboard = (props) => {
  const [userData, setUserData] = useContext(AuthContext);
  // Find the current employee by firstName (from props.data)
  const employee = userData?.employees?.find(e => e.firstName === props.data.firstName);
  return (
    <div className='p-10 bg-[#1c1c1c] h-screen'>
      <Headers changeUser={props.changeUser} data={employee} />
      {employee && <TaskListNumbers data={employee} />}
      {employee && <TaskList data={employee} setUserData={setUserData} userData={userData} />}
    </div>
  );
};

EmployeeDashboard.propTypes = {
  changeUser: PropTypes.func.isRequired,
  data: PropTypes.object.isRequired
};

export default EmployeeDashboard;
