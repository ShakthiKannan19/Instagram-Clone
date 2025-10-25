import React, { useEffect, useState } from 'react'
import { useParams,Link,useNavigate } from 'react-router-dom'


function ViewStory() {
  const { id,tot } = useParams();
  const [story, setStory] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/story/${id}`)
    .then(res=>res.json())
    .then(data=>setStory(data))
    .catch(err=>console.log(err))
  },[id]);
   
  const navigate=useNavigate();
  console.log(story?story:"null story");
  if(id>tot || id<=0){
      navigate('/');
  }


  return (
    <div>
    { story? 
      <div>
        
          <div className='storysi d-flex justify-content-center align-items-center'>
            <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}><i className="bi bi-arrow-left-circle-fill"></i></Link>
            <img className='st vh-100' src={story.image} alt="" />
            <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}`}><i className="bi bi-arrow-right-circle-fill"></i></Link>

          </div>
        
      </div>
    :
    <div>Loading...</div>}
    </div>
    
  )
}

export default ViewStory