// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import PatientCard from './components/PatientCard'
import PatientCardObj  from './components/PatientCardObj'
import TodoItem from './components/TodoItem'
import LikedButton from './components/LikedButton'
import {useState } from 'react'
import DumbLikedButton from './components/dumbLikedButton'
function App() {
  // const [count, setCount] = useState(0)
  //define patient 
  const patient1 = {
    name: "An Nguyen", 
    age: 34, 
    diagnose: "Common Cold", 
  } 
  const todo = {
    taskName: "Crack", 
    isCompleted : false
  }

  //example data 
  const data = {
    label: "my channel.", 
    isCompleted: false
  }

  //Lesson 3: //Lifting state up 
  //1. Define state count 
  const [count, setCount] = useState(0); 
  //supportary state for like button 
  const [liked, setLiked] = useState(false); 
  //2. define handleIncrement function 
  const handleIncrement = () => {
    liked ? setCount(count + 1) : setCount(count);  
    setLiked(!liked); 
  }; 



  return (
    <>
      <h1>Hello World!</h1> 
      <p>Welcome Phu to React-Tutorial.</p>
      {/* <PatientCard {...patient1}></PatientCard>
      <PatientCard {...patient2}></PatientCard> */}
      <PatientCard patient = {patient1}></PatientCard>
      <TodoItem todo={todo}></TodoItem>
      <LikedButton data={data}></LikedButton>
      <h1>Total Likes: {count}, Status: {liked ? 'Liked' : 'Like'}</h1>
      <DumbLikedButton onLike={handleIncrement}></DumbLikedButton>
    </>
  )
}

export default App 