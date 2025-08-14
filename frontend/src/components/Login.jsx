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
        phoneno:'',
})
const navigate=useNavigate()
function capValue(e){
    e.preventDefault();
    axios.post()
    .then((res)=>{
      console.log('form submitted',form)
      alert(res.data.message);
      if(res.data.message==='login successfull'){
        navigate('/route')
      }
    })
    .catch((err)=>{
      console.error(err);
      alert("invalid credentials or server error")
      navigate('/')
    })
  
}
  return (
    <div>
      <h2 style={{marginLeft:'40%',color:'darkviolet'}}>LOGIN</h2>
      <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '45ch',  marginLeft:'30%',} }}
      noValidate
      autoComplete="off"
    >
      <TextField id="outlined-basic" label="name" variant="outlined"  /><br />
      <TextField id="outlined-basic" label="password" variant="outlined" /><br />
      <TextField id="outlined-basic" label="email" variant="outlined" /><br />
      <TextField id="outlined-basic" label="phoneno" variant="outlined" /><br />
      <Button variant="contained" style={{backgroundColor:'darkviolet'}}>Login</Button>

      
    </Box>
  
    </div>
  )
}

export default Login
