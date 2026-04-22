import { useState, useCallback, useEffect , useRef} from 'react'

function App() {  
  const [length, setLength] = useState(8);
  const [isNumberAllowed, setIsNumberAllowed] = useState(false);
  const [isSpeCharAllowed, setIsSpeCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  //use Ref hook

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    
    if (isNumberAllowed) str += "0123456789";
    if (isSpeCharAllowed) str += "!@#$%^&*-_+=[]{}~`";

    for (let i = 1; i <= length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }

    setPassword(pass);
  }, [length, isNumberAllowed, isSpeCharAllowed]);

  //UseCallback we are simply using for optimization pupose directly i can write here a function

  const copyPassToClipBoard = useCallback(()=>{
    //This will select whole pass and here we are selecting conditionally because, it may be empty sometime
    passwordRef.current?.select();
    //If you want to select some portion
    passwordRef.current?.setSelectionRange(0, 5);
    //Alone this line will make us select the data but it will not visually show us what we are selecting
    window.navigator.clipboard.writeText(password);
  }, [password])
  // This triggers the generator when the page loads or dependencies change
  useEffect(() => {
    passwordGenerator();
  }, [length, isNumberAllowed, isSpeCharAllowed, passwordGenerator]);

  return (
    // Background wrapper to make the card pop like the image
    <div className="w-full h-screen bg-black pt-20"> 
      
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-8 my-8 bg-gray-800 text-orange-500'>
        <h1 className='text-white text-center text-2xl mb-4'>Password generator</h1>
        
        <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white'>
          <input 
            type="text"
            value={password}
            className='outline-none w-full py-2 px-3 text-gray-700'      
            placeholder='Password'     
            readOnly
            ref={passwordRef}
          />
          <button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 hover:bg-blue-800' onClick={copyPassToClipBoard}>
            copy
          </button>
        </div>

        {/* You'll likely want these controls next to match the tutorial */}
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input 
              type="range"
              min={6}
              max={100}
              value={length}
              className='cursor-pointer'
              onChange={(e) => {setLength(e.target.value)}}
            />
            <label>Length: {length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input 
              type="checkbox"
              defaultValue={isNumberAllowed}
              id="numberInput"
              onChange={(e) => {setIsNumberAllowed(prev=>!prev)}}
            />
            <label>Number</label>
          </div>
            <div className='flex items-center gap-x-1'>
            <input 
              type="checkbox"
              defaultValue={isSpeCharAllowed}
              id="numberInput"
              onChange={(e) => {setIsSpeCharAllowed(prev=>!prev)}}
            />
            <label>special</label>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App