import React from 'react'
import { useState } from 'react'
import { setLocalStorage } from '../../utils/localStorage'
import PropTypes from 'prop-types'

const Header = (props) => {

  /* const [username, setUsername] = useState("")

  if(!data){
    setUsername("admin")
  }else{
    setUsername(data.firstName)
  }
 */

  const logoutUser = () => {
    localStorage.setItem("loggedInUser", "")
   props.changeUser("")
    
/*     window.location.reload()
 */  }
  return (
     <div className='flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 sm:gap-0'>
      <h1 className='text-2xl font-medium'>Hello <br /> <span className='text-3xl font-semibold'>{props.data && props.data.firstName ? props.data.firstName : "admin"} {'👋'}</span></h1>
      <button onClick={logoutUser} className="bg-red-600 text-lg font-medium text-white px-5 py-2 rounded-sm w-full sm:w-auto">Log Out</button>
    </div>
  )
}

Header.propTypes = {
  changeUser: PropTypes.func.isRequired,
  data: PropTypes.object
}

export default Header
