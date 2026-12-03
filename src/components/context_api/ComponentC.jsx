import React from 'react'
import { Data , DataOne } from '../App'
const ComponentC = () => {
  return (
    <div>
        <Data.Consumer>
            {(name) => {
                return(
                    <DataOne.Consumer>
                        {(age) => {
                            return <h1>My name is {name} and I'm {age} years old.</h1>
                        }}
                    </DataOne.Consumer>
                ) 
            }}
        </Data.Consumer>
    </div>
  )
}

export default ComponentC