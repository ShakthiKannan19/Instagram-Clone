import React, {useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import './Feed.css'
function Stories() {

    const [stories, setStories] =useState([]);
    let tot=0;
    const navigate=useNavigate();

    useEffect(() => {
        fetch("http://localhost:3000/story")
            .then(res=>res.json())
            .then(data=>setStories(data))
            .catch(err=>console.log(err))
    })

    return (
        <div className="story d-flex">
            <div className="d-none">
                {tot=stories.length}
                </div> 
            {stories.length >0  ?(
                stories.map((story)=>(
                    <div key={story.id} className="mx-1" onClick={()=>{navigate(`/story/${story.id}/${tot}`)}}>
                        <div className="gradient-border">
                            <img className="dp-story rounded-circle" src= {story.profilePic} alt="dp"/>
                        </div>
                        <p className="stt text-truncate w-75">{story.username}</p>
                    </div>
                ))
            ):(<p>Loading...</p>)}
        </div>
    );
}
export default Stories;