import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosinterceptot';




const Add = () => {
  const[form,setForm]=useState({
    productTitle:'',
    productDescription:'',
    status:'',
    imageUrl:'',
  })
  let location=useLocation();
    useEffect(()=>{
      if(location.state!=null){
        setForm({...form,
          productTitle:location.state.Blog.productTitle,
          productDescription:location.state.Blog.productDescription,
          status:location.state.Blog.status,
          imageUrl:location.state.Blog.imageUrl
        })
      }

    },[])
 
  const navigate=useNavigate();
  
  function handleSubmit(e){
    if(location.state!=null){
      axiosInstance.put('http://localhost:4800/route/update/'+ location.state.Blog._id,form)
      .then((res)=>{
        console.log('updated',res.data)
        alert('updated')
        navigate('/')
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    else{
    
    
    // if (!form.productTitle || !form.productDescription || !form.status || !form.imageUrl) {
    // alert("⚠️ Please fill all the fields before submitting!");
    // return; // stop execution
      // e.preventDefault();
  
    axiosInstance.post('http://localhost:4800/route/add',form)
    .then((res)=>{
      console.log('added',res.data)
      
      alert('product added succesfully')
      navigate('/')

    })  
    .catch((err)=>{
    console.error(err)
  })
  
  }
}
   
  
  return (
    <div style={{marginLeft:'30%'}}>
      <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ '& > :not(style)': { m: 1, width: '45ch' } }}
      noValidate
      autoComplete="off"
    >
        <h2 style={{color:'darkviolet', marginLeft:'10%'}}>ADD PRODUCT</h2><br />
        
      <TextField id="outlined-basic" 
       label="product title" 
       variant="outlined" 
       value={form.productTitle} 
       onChange={(e)=>setForm({...form,productTitle:e.target.value})} /><br />


      <TextField id="outlined-basic" 
      label="product description" 
      variant="outlined"
      value={form.productDescription} 
      onChange={(e)=>setForm({...form,productDescription:e.target.value})} /><br />


      <TextField id="outlined-basic"
       label="status" 
       variant="outlined"
       value={form.status} 
       onChange={(e)=>setForm({...form,status:e.target.value})} /><br />


      <TextField id="outlined-basic"
       label="imageurl"
        variant="outlined" 
        value={form.imageUrl}
         onChange={(e)=>setForm({...form,imageUrl:e.target.value})}/><br />

      <Button variant="contained" type='submit' style={{background:" darkviolet"}}>AddProduct</Button>

    
    </Box>
    </div>
  )
}

export default Add
