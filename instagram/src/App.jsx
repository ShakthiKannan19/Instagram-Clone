import React from 'react'
import SideBar from './component/SideBar/SideBar'
import './App.css'
import Feed from "./component/Feed/Feed.jsx";
import Suggestions from './component/Suggestions/Suggestions.jsx';

function App() {
  return (
    <div className='d-flex vh-100'>
      <div className='w-20'><SideBar/></div>
      <div className='w-50'><Feed/></div>
      <div className='w-30'><Suggestions/></div>
    </div>
  )
}

export default App