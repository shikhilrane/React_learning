import React from 'react'

const Card = (props) => {
  return (
    <div>
        {props.name} {props.children}
    </div>
  )
}

export default Card

/*
    Passing props as a childern
        1. In our custom component pass props as a parameter
        2. In App.jsx, pass this function as a element. e.g. <Card><Card/> (remember not as calling function like <Card></Card>)
        3. Then pass data inside that element in App.jsx
        4. Everything inside of that element will consider as childern
        5. Now we can call that data in Card.jsx by using {props.jsx}
    use case : if i dont know what data will i get in custom component, but this the way to handle them
                when we want to create higher order components or wrapper then we use {props.children}
*/