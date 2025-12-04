import React, { useContext } from 'react'
import { themeContext } from '../App'

const ChildC = () => {
    // const theme = useContext(themeContext)   //1


    const {theme, setTheme} = useContext(themeContext);
    function handleClick() {
        if (theme === "light") {
            setTheme("dark")
        }else{
            setTheme("light")
        }
    }
  return (
    <div>
        {/* 1 */}
        {/* data : {theme} */}
        <br/>


        <button onClick={handleClick}>Change Theme</button>
    </div>
  )
}

export default ChildC