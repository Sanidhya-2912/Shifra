import React, { createContext, useState } from 'react'
import run from '../gemini'
export const datacontext=createContext()

const Usercontext = ({children}) => {
    function speak(text){
        let text_speak=new SpeechSynthesisUtterance(text)
        text_speak.volume=1
        text_speak.rate=1
        text_speak.pitch=1
        text_speak.lang="hi-GB"
        window.speechSynthesis.speak(text_speak)
    }
    let [speaking,setspeaking]=useState(false)
    let [prompt,setPrompt]=useState("Listening...")
    let [response,setresponse]=useState(false)
    async function aiResponse(prompt){
     let text=await run(prompt)
     let newtext=text.split("**")&&text.split("*")&&text.replace("google","Sanidhya")&&text.replace("Google","Sanidhya")
     setPrompt(newtext)
     speak(newtext)
     setresponse(true)
     setTimeout(()=>{setspeaking(false)},5000)
     
    }
    let speechrecognition=window.SpeechRecognition||window.webkitSpeechRecognition
    let recognition=new speechrecognition()
    recognition.onresult=(e)=>{
    let currentIndex=e.resultIndex
    let transcript=e.results[currentIndex][0].transcript
    setPrompt(transcript)
    takeCommand(transcript.toLowerCase())
}
function takeCommand(command){
  if(command.includes("open")&&command.includes("youtube")){
    window.open("https://www.youtube.com/","_blank")
    speak("I am opening YouTube")
    setPrompt("I am opening YouTube")
    setresponse(true)
    setTimeout(()=>{setspeaking(false)},5000)

  }
  else if(command.includes("open")&&command.includes("instagram")){
    window.open("https://www.instagram.com/","_blank")
    speak("I am opening Instagram")
    setPrompt("I am opening Instagram")
    setresponse(true)
    setTimeout(()=>{setspeaking(false)},5000)

  }
  if(command.includes("open")&&command.includes("google")){
    window.open("https://www.google.com/","_blank")
    speak("I am opening Google")
    setPrompt("I am opening Google")
    setresponse(true)
    setTimeout(()=>{setspeaking(false)},5000)

  }
  else{
    aiResponse(command)
  }
}
    let value={
      recognition ,speaking,setspeaking ,prompt,setPrompt,response ,setresponse
    
    }
  return (
    <div>
        <datacontext.Provider value={value}>
          {children}
        </datacontext.Provider>
      
    </div>
  )
}

export default Usercontext
