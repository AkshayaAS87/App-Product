import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';



const Login = () => {
    const [form,setForm]=useState({
        name:'',
        password:'',
        email:'',
        phoneno:''
})
const navigate=useNavigate()
function capValue(e){
    e.preventDefault();
    axios.post('http://localhost:4800/user/login',form)
    .then((res)=>{
      // console.log('form submitted',res.data)
      // // alert(res.data.message);
      // // if(res.data.message==='login successfull'){
      // //   navigate('/route')
      // // }
      // alert('login successfully')
      // navigate('/')
      alert(res.data.message)
      if(res.data.usertoken){
        localStorage.setItem('token',res.data.usertoken)
        navigate('/')
      }
    })
    .catch((err)=>{
      console.error(err);
      alert("invalid credentials or server error")
      navigate('/login')
    })
  
}
  return (
    <div>
      <h2 style={{marginLeft:'40%',color:'darkviolet'}}>LOGIN</h2>
      <Box
      component="form"
      onSubmit={capValue}
      sx={{ '& > :not(style)': { m: 1, width: '45ch',  marginLeft:'30%',} }}
      noValidate
      autoComplete="off"
    >
      <TextField id="outlined-basic"
       label="email"
        variant="outlined"
        value={form.email}
        onChange={(e)=>setForm({...form,email:e.target.value})} /><br />
        <TextField id="outlined-basic" 
      label="password" 
      variant="outlined"
      value={form.password}
      onChange={(e)=>setForm({...form,password:e.target.value})} /><br />
      
       <Button variant="contained" type='submit' style={{backgroundColor:'darkviolet'}}>Login</Button>

      
    </Box>
  
    </div>
  )
}

export default Login
