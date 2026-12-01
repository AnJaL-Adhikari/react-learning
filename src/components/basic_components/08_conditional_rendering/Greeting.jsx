import React from 'react'


/*
const App = () => {
  return (
    <div>
  <Greeting timeOfDay="afternoon" />
    </div>
  )
}
*/


const IsMorning = () => <h1>Good morning!</h1>
const IsAfternoon = () => <h1>Good Afternoon!</h1>
const Greeting = (props) => {
 
    if(props.timeOfDay === "morning"){
        return <IsMorning />
    }
    else if(props.timeOfDay === "afternoon"){
        return <IsAfternoon />
    }
  
}

export default Greeting