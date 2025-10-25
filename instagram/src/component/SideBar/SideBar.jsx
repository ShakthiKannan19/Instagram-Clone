import React from 'react'
import { useNavigate } from 'react-router-dom'
import './SideBar.css'
import img from '../../assets/Instagram_text.png'
function SideBar() {

    const navigate=useNavigate();

  return (
      <div className="  m-3">
          <div className="d-flex flex-column gap-3 hover-overlay">
              <img className="logo_text" src={img} alt="" />
              <div><i className="bi bi-house-door-fill"></i>Home</div>
              <div><i className="bi bi-search"></i>Search</div>
              <div><i className="bi bi-compass"></i>Explore</div>
              <div><i className="bi bi-collection-play"></i>Reels</div>
              <div><i className="bi bi-chat-dots"></i>Messages</div>
              <div><i className="bi bi-heart"></i>Notification</div>
              <div><i className="bi bi-plus-square"></i>Create</div>
              <div onClick={()=>{navigate('/profile')}}><i className="bi bi-person-circle"></i>Profile</div>
          </div>
          <div className="position-fixed bottom-0 d-flex flex-column gap-3 mb-3">
              <div><i className="bi bi-threads"></i>Threads</div>
              <div><i className="bi bi-list"></i>More</div>
          </div>
      </div>
  )
}

export default SideBar
