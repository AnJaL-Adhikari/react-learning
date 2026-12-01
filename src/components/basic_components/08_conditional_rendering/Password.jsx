import React from 'react'

/*
const App = () => {
  return (
   <Password isValid={false} />
  )
}
 */

const ValidPassword = () => <h1>Valid Password</h1>
const InValidPassword = () => <h1>Invalid Password</h1>

  
const Password = ({ isValid }) =>  isValid ? <ValidPassword /> : <InValidPassword />
  //  if(isValid){
  //   return <ValidPassword />
  //  }
  //  return <InValidPassword />
  // 
  


export default Password