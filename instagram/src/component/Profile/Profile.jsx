import axios from "axios"
import { useEffect, useState } from "react"
import { data,Link } from "react-router-dom";



function Profile() {

  const [profile,setProfile]=useState({
    username:"",
    profilePic:"",
  });

  const [followers, setFollowers] = useState([]);
  const [unfollow,setUnFollow]= useState(0);

  useEffect(()=>{
    axios.get('http://localhost:3000/profile')
    .then(data=>setProfile(data.data))
    .catch(err=>console.log(err))

    axios.get('http://localhost:3000/follows')
    .then(data=> {setFollowers(data.data); console.log(data.data)})
    .catch(err=>console.log("Error fetching followers", err))
    
  },[unfollow])

  function handleOnChange(e){
    setProfile(prev => ({...prev,[e.target.name]:e.target.value}))
  }

  const  handleUpdate = async () => {
    axios.put("http://localhost:3000/profile", profile)
    .then(console.log("Profile Updated"))
    .catch(err=> console.log(err))
    console.log(profile) 
  }

  const handleUnFollow = async (id,username) => {
    axios.delete(`http://localhost:3000/follows/${id}`)
    .then(alert(`Unfollowed Successfully ${username}`))
    .then(setUnFollow(!unfollow))
    .catch(err => console.log("Error unfollowing user", err))
  }

  return (
    <div className="m-5">
      {profile ?(
        <div>
          
          <div>
             <img src={profile.profilePic} className="ij rounded-circle"/>
            <h5>{profile.username}</h5>
          </div>
         
        <input className="form-control my-4" type="text" value={profile.username} name="username" onChange={handleOnChange}/>

        <input className="form-control"  type="text" value={profile.profilePic} name="profilePic" onChange={handleOnChange}/>

        <button className="btn btn-primary my-4" onClick={handleUpdate}>Update</button>
        </div>
      ):(<div>Loading Profile</div>)}

      {followers.length > 0 ? (
        <div>
          {followers.map((follows)=>(
            <div className="d-flex my-3" key={follows.id}>
              <img className="dp-story rounded-circle mx-2" src={follows.profilePic} alt="" />
                {follows.username}
                <button className="btn btn-primary ms-auto" onClick={()=>handleUnFollow(follows.id,follows.username)}>Un Follow</button>
            </div>
          ))}
        </div>
      ):(
        <div>Loading Followers</div>
        )}

        <Link className="btn btn-primary my-4" to="/">Home</Link>
    </div>
  )
}

export default Profile