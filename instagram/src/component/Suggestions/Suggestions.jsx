import React, { useState,useEffect, use} from 'react'
import './Suggestions.css'
import axios from 'axios';
function Suggestions() {

    const [profile,setProfile]=useState(null);
    const [Suggestions,SetSuggestions]=useState([]);

    useEffect(() => {
            fetch("http://localhost:3000/profile")
                .then(res=>res.json())
                .then(data=>setProfile(data))
                .catch(err=>console.log(err))

             fetch("http://localhost:3000/suggestions")
                .then(res => res.json())
                .then(data => SetSuggestions(data))
                .catch(err => console.log(err))
        },[])

    const handleFollow = (id,username,profilePic) => {
        axios.post('http://localhost:3000/follows',{"id":id,"username":username,"profilePic":profilePic})
        .then(alert("Followed Successfully"))
        .catch(err => console.log("Error following user", err))
    }

  return (
   <div className="w-75 m-4">
    <div >
        {profile ?(
            <div className='prodiv '>
                   
                 <div key={profile.id} className="d-flex">
                    <img className="dp rounded-circle" src={profile.profilePic} alt="Profile Pic"/>
                    <h5>{profile.username}</h5>
                    <small className="ms-auto text-primary">Switch</small>
                </div>
            </div>
            )
        :( <p>Loading...</p>)}
    </div>
       <div className="d-flex my-4">
           <p>Suggested for you</p>
           <b className="ms-auto">See All</b>
       </div>
    <div className='sugdiv'>
    {Suggestions.length > 0 ? (
      <div>
        {Suggestions.map((suggestion) =>(
            <div className='my-3'>
                <div key={suggestion.id} className="d-flex my-2 ">
                    <img className="dp rounded-circle" src={suggestion.profilePic} alt="Profile Pic"/>
                    <h5>{suggestion.username}</h5>
                    <a className="ms-auto text-white btn btn-primary " onClick={()=>handleFollow(suggestion.id,suggestion.username,suggestion.profilePic)}>Follow</a>
                </div>
            </div>
        ))}
      </div>
    ):(
   <div>Loading...</div>)
  }
    </div>
   </div>
  )
}
export default Suggestions;
