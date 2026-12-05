import React, { useContext } from 'react'
import { Data , DataOne } from '../App';

const ComponentD = () => {

    const userName = useContext(Data);
    const age = useContext(DataOne);

  return (
    <div>
        <h1>My name is {userName} and I'm {age} years old </h1>
    </div>
  )
}

export default ComponentD



// App.jsx

/*
import React from 'react'
import { createContext } from 'react'
import ComponentD from './context_api/ComponentD'


export const Data = createContext()
export const DataOne = createContext()
const App = () => {
  const name = "Shang-Chi";
  const age = 25;


  return (
    <div>
      <Data.Provider value={name}>

        <DataOne.Provider value={age}>

          <ComponentD />

        </DataOne.Provider>



      </Data.Provider>

    </div>
  )
}

export default App

*/