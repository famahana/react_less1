import React, { use } from "react"
import './App.css'
import User from "./components/User/User"
import Info from "./components/info.tsx"
import './components/User/Info.css'



class Test extends React.Component{
  render(){
    return<></>
  }
}
function App() {
  //let a: number = 10
  return(
    <>
    <h1>
    <Info name="Test Test Test" phone= "+420768546876" mail = "test@gmail.com"/>
    </h1>


    {/* <User name="Alex" age = {10}/>
     <h1><>I am component{a+10}</></h1>
     <h2>fhada</h2>
    <User name="bob" age = {18}/> */}
    </>

  )
 
}

export default App
