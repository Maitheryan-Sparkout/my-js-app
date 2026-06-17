"use client";

import { useState } from "react";

export default function Home() {
  const[isLoggedIn,setIsLoggedIn]=useState(false);

  const[username,setUsername]=useState("");
  const[password,setPassword]=useState("");

  const [eventName, setEventName] = useState("");
  const [eventDate,setEventDate]=useState('');
  const [eventLocation,setEventLocation]=useState('');
  const [events,setEvents]=useState([]);

  const login=()=>{
    if(
      username=== "admin" && 
      password === "12345"
    ){
      setIsLoggedIn(true);
    }else{
      alert("Invalid Username or Password");
    }
  };


  const deleteEvent=(id)=>{
      setEvents(
        events.filter((event)=> event.id !==id));
    };
  
  const addEvent=()=>{
    if(!eventName || !eventDate) return;
    const newEvent={
      id:Date.now(),
      name:eventName,
      date:eventDate,
      location:eventLocation,
      
    };
    
    setEvents([...events,newEvent]);
    setEventName(" ");
    setEventDate(" ");
    setEventLocation(" ");
  };

  if(!isLoggedIn){
    return(
      <div className="background-animation">
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>

      <div className="log">
      <div className="log-in">
        <h1>Login</h1>

        <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e)=>
          setUsername(e.target.value)
        }
        />

        <input
        type="text"
        placeholder="Password"
        value={password}
        onChange={(e)=>
          setPassword(e.target.value)
        }
        />

        <button onClick={login}>Enter</button>
      </div>
      </div>
      </div>
    );
  }
  
  return (
    <div className="mainpage">
    
      <h1>Event Management System</h1>
<div className="container">
      <input
        type="text"
        placeholder="Enter Event Name"
        value={eventName}
        onChange={(e) =>
          setEventName(e.target.value)
        }
      />
      <input 
        type="date"
        value={eventDate}
        onChange={(e) =>
          setEventDate(e.target.value)
        }required
      />
      <input 
        type="text"
        placeholder="Enter Event Location"
        value={eventLocation}
        onChange={(e) =>
          setEventLocation(e.target.value)
        } required
      />
      <button onClick={addEvent}>
        Add Events
      </button>

      <div className="card">
        {events.map((event)=>(
          <div className="event-card" key={event.id}>
            <h3>{event.name}</h3>
            <p>Date: {event.date}</p>
            <p>Location: {event.location}</p>
            
            <button onClick={()=>deleteEvent(event.id)}>
        Delete Event
      </button><br /><hr />
            </div>
            
        ))}
        
        
        </div>
    </div>
    </div>
  );
}
