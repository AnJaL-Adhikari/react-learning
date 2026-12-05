import React from 'react'
import ComponentB from './ComponentB'

const ComponentA = () => {
  return (
    <div>
        <ComponentB />
    </div>
  )
}

export default ComponentA;


// App.jsx
/*
import React from 'react'
import { createContext } from 'react'
import ComponentA from './context_api/ComponentA'

export const Data = createContext()
export const DataOne = createContext()
const App = () => {
const  name = "Shang-Chi";
const age = 25;


  return (
    <div>
      <Data.Provider value={name}>

        <DataOne.Provider value={age}>

        <ComponentA />

        </DataOne.Provider>

      </Data.Provider>

    </div>
  )
}

export default App

*/
