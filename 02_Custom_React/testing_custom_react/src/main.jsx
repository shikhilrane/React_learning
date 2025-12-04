import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

function MyApp() {
    return(
      <div>
          <h1>Custom App</h1>
      </div>
    )
}

const reactElement = {
    type: 'a',
    props: {
        href: "https://google.com",
        target: "_blank"
    },
    content: "Click me to visit google"
}

const anotherElement = (
  <a href="https://google.com" target="_blank">Click me to visit google</a>
)

const reactElementOfReact = React.createElement(
    "a",
    {href: "https://google.com",  target: "_blank"},
    "Click me to visit google"
)

const anotherUser = "Shikhil Kishor Rane"
const reactElementOfReactOne = React.createElement(
    "a",
    {href: "https://google.com",  target: "_blank"},
    "Click me to visit google ",
    anotherUser
)


createRoot(document.getElementById('root')).render(

    // <StrictMode>   
    //     <App />     
    // </StrictMode>,           // 1.

    // <App />                  // 2.

    // <MyApp />                // 3.

    // MyApp()                  // 4.

    // <reactElement/>          // 5.

    // anotherElement           // 6.

    // reactElementOfReact      // 7.

    // <App/>                   // 8.

    // reactElementOfReactOne   // 9.
)


/*
    WE NEED TO UNDERSTAND, REACT ACCEPTS COMPONENTS AS FUNCTIONS, AND THE BUNDLER (LIKE BABEL) TRANSFORMS JSX INTO OBJECTS THAT REACT USES TO UPDATE THE DOM.
    Babel transforms JSX (including fragments) into React function calls.
    React renders those elements into the webpage’s DOM.

    1. Normal calling with <StrictMode>...</StrictMode>
    2. Normal calling without <StrictMode>...</StrictMode>
    3. If we are pushing normal function to render as jsx then how it is still running
      - Because Every react uses bundler like babel and they use to improve and update syntax and that bundler converts the syntax
      - React dont know understand js syntax, it can only undestand jsx (HTML in JS)
        But to make a tree, jsx need to be converted into js object syntax and that is done by bundler
    4. we can even run function like this but it STRICTLY NOT RECOMMENDED
    5. If we think, from 3rd point, jsx convt into js object then reactElement should have even run
      - but it doesn't happen because bundler take jsx and convt it into js object to make dom tree but it accepts a function to execute in root instead we are passing directly object in root to execute which is not executeable
    6. This works, it get converted into object in dom
      - so why 5. is not working? You're creating a similar-looking object manually (reactElement). But React accepts JSX, and rejects your custom object.
    7. This element is created by using React library
    8. Injected variable in function of App.jsx. 
    9. Injecting variable in react element. we can only push evaluated expression in element and can't use things if statement in such things because at the end of the day this element get convt into object and object doens't support non-evaluated expressions
*/