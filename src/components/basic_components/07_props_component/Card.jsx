import React from 'react'

/*
const App = () => {
  return (
    <Card>
      <h1>Card 1</h1>
      <p>This is card number 1 </p>

      <h1>Card 2</h1>
      <p>This is card number 2 </p>

      <h1>Card 3</h1>
      <p>This is card number 3 </p>
    </Card>
  )
}
*/
const Card = (props) => {
    return (
        <div>{props.children}</div>
    )
}

export default Card