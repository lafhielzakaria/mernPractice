import CarCart from './components/CarCart';
import CarList from './components/CarList';
import { useState,useEffect } from 'react';
const baseApi = 'http://localhost:3000/api/car';
function App() {
  const [cars , setCars] = useState([]);
  const [form , setForm] = useState({name : "" , year : "" , price : ""})
  function handleChange(field , value){
  setForm(previous=>({...previous , [field]:value}));
  }
  function handleCarForm(){
    console.log(form);
  fetch(`${baseApi}/create`,{
    method: "Post",
    body: form
  }) 
  }
useEffect(()=>{
  // fetch(`${baseApi}/getAll`,{
  // }) 
},[])
  return (
    <main className="app">
      <h1>MERN Practice</h1>
      <p>React frontend is ready.</p>
      <form action={handleCarForm}>
       <input onChange={event=>handleChange("name",event.target.value.trim())} type="text" placeholder='name : ' value = {form.name} />
       <input onChange={event=>handleChange("year",event.target.value.trim())} type="text" placeholder='year : ' value = {form.year} />
       <input onChange={event=>handleChange("price",event.target.value.trim())} type="text" placeholder='price : ' value = {form.price} />
       <button type='submit'>create</button>
      </form>
    </main>
  );
}

export default App;
