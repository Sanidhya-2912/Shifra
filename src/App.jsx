import React, { useContext } from 'react'
import "./App.css"
import vi from "./assets/images/ai.png"
import { CiMicrophoneOn } from "react-icons/ci";
import { datacontext } from './Context/Usercontext';
import speakimg from './assets/images/speak.gif'
import aigif from './assets/images/aiVoice.gif';


const App = () => {
  let {recognition,speaking,setspeaking,prompt,setPrompt,response,setresponse}=useContext(datacontext)
 

  return (
    <div className='main'>
      <img src={vi} alt=""id="shifra"></img>
      <span>I am Shifra,Your Advanced Virtual Assistant</span>
      {!speaking?
        <button onClick={()=>{
          setPrompt("Listening...")
      setspeaking(true)
      setresponse(false)
        recognition.start()
      }}>Click here <CiMicrophoneOn /></button>
      :
      <div className='response'>
        {!response?<img src={speakimg} alt="" id='speak'/>:
        <img src={aigif} alt="" id='aigif'/>
        }
        
        <p>{prompt}</p>

      </div>

    }
    
      
      
    </div>
  )
}

export default App
