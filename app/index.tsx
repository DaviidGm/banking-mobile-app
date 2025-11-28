import { useState } from 'react';
import Splash from "./src/screens/Splash";
import Register from "./src/screens/Register";
import Login from "./src/screens/Login";

export default function App() {
  const [ShowSplash, SetShowSplash]= useState(true);

  if(ShowSplash){
    return <Splash onFinish={()=>SetShowSplash(false)}/>
  }

  return <Register />
  //return <Login />
}
