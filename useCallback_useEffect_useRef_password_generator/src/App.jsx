// Importing React features (hooks) and CSS file for styling
import { useState , useCallback, useEffect, useRef } from 'react'
import './App.css'

// Main App component
function App() {

  // Creating variables using React state
  const [length, setLength] = useState(8);                // Password length (default is 8)
  const [numberAllowed, setNumberAllowed] = useState(false); // Should numbers be included?
  const [charAllowed, setCharAllowed] = useState(false);     // Should special characters be included?
  const [password, setPassword] = useState("")               // This stores the generated password

  // This is a reference to the input box (used for copy feature)
  const passwordRef = useRef(null)

  // Function to generate a random password
  const passwordGenerator = useCallback(() => {
    let pass = "";                                           // This will hold the final password
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"; // Basic letters

    // Add numbers if checkbox is checked
    if (numberAllowed) {
      str += "0123456789";
    }

    // Add special characters if checkbox is checked
    if (charAllowed) {
      str += "!@#$%^&*()_+={}~`[]";
    }

    // Loop to pick random characters from the string
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)  // Pick a random position
      pass += str.charAt(char);                              // Add that character to password
    }

    // Save the final password to state
    setPassword(pass);
  });

  // Function to copy password to clipboard
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();                           // Select the input text
    passwordRef.current?.setSelectionRange(0,9);             // Select characters from 0 to 9 (could be dynamic)
    window.navigator.clipboard.writeText(password)           // Copy it to clipboard
  },[password])

  // Whenever length or checkboxes change, create a new password
  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed]);

  // HTML that will be shown on screen
  return (
    <>
      {/* Main box for password generator */}
      <div className='w-full max-w-md mx-auto shadow-md shadow-amber-200 rounded-lg px-4 my-8 text-orange-500 bg-gray-800'> 
        Password generator

        {/* Box showing the password and copy button */}
        <div className='flex shadow-md rounded-lg overflow-hidden mb-4'>
          <input 
            type="text" 
            value={password} 
            className='outline-none w-full py-1 px-3' 
            placeholder='Password' 
            ref={passwordRef} // Connect input box to useRef for copy
          />
          <button 
            className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0' 
            onClick={copyPasswordToClipboard}
          >
            Copy
          </button>
        </div>
      </div>

      {/* Settings area - change password length, allow numbers/symbols */}
      <div className='flex text-sm gap-x-2'>

        {/* Range to select password length */}
        <div className='flex items-center gap-x-1'>
          <input 
            type="range" 
            min={6} 
            value={length} 
            max={100} 
            className='cursor-pointer' 
            onChange={(e) => {
              setLength(e.target.value)  // Update password length
            }}
          />
          <label htmlFor="">Length : {length}</label>
        </div>

        {/* Checkbox to allow numbers in password */}
        <div className='flex items-center gap-x-1'>
          <input 
            type="checkbox" 
            defaultChecked={numberAllowed} 
            id="numberInput" 
            onChange={() => {
              setNumberAllowed((prev) => !prev) // Toggle true/false
            }}
          />
          <label htmlFor="numberInput">Numbers</label>
        </div>

        {/* Checkbox to allow special characters in password */}
        <div className='flex items-center gap-x-1'>
          <input 
            type="checkbox" 
            defaultChecked={charAllowed} 
            id="charInput" 
            onChange={() => {
              setCharAllowed((prev) => !prev) // Toggle true/false
            }}
          />
          <label htmlFor="charInput">Characters</label>
        </div>
      </div>
    </>
  )
}

// Export this App component so it can be used in index.js
export default App
