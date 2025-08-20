import React, { useEffect, useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosinterceptot';


const Home = () => {
  const token=localStorage.getItem('token')
//   const products=[{productTitle:'colgate',
//     productDescription:'Colgate is a well-known brand primarily associated with oral hygiene products, including toothpaste, toothbrushes, and mouthwash. It is owned by Colgate-Palmolive, an American multinational company.',
//     status:'avaliable',
//     imageUrl:'data:image/png;base64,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',
//   }
// ,{
//   productTitle:'Dettol',
//   productDescription:'Colgate is a well-known brand primarily associated with oral hygiene products, including toothpaste, toothbrushes, and mouthwash. It is owned by Colgate-Palmolive, an American multinational company.',
//   status:'avaliable',
//   imageUrl:'https://upload.wikimedia.org/wikipedia/en/thumb/a/a9/Dettol_logo.png/250px-Dettol_logo.png',

// },
// {
//   productTitle:'shampoo',
//   productDescription:'Colgate is a well-known brand primarily associated with oral hygiene products, including toothpaste, toothbrushes, and mouthwash. It is owned by Colgate-Palmolive, an American multinational company.',
//   status:'avaliable',
//   imageUrl:'https://cdn.tirabeauty.com/v2/billowing-snowflake-434234/tira-p/wrkr/products/pictures/item/free/resize-w:540/1053543/DtVkLYHDxo-8901526603459_1.jpg',

// }]
const[products,setProducts]=useState([]);
  useEffect(()=>{
    axios.get('http://localhost:4800/route/')
    .then((response)=>{
      setProducts(response.data)
    })
    .catch((err)=>{
     console.log(err)
    })
  },[])
  let deleteProduct=(id)=>{
    axiosInstance.delete('http://localhost:4800/route/delete/'+id)
    .then((res)=>{
      window.location.reload()
    })
    .catch((err)=>{
      console.error(err)
    })
  }
  //function for updation
  const navigate=useNavigate()
  let updateProduct=(Blog)=>{
    navigate('/add',{state:{Blog}})
  }
  //to track the current location
    
    

  return (
    <div style={{display:'flex',flexWrap:'wrap',gap:'50px',margin:20}}>
      {products.map((product)=>(
      <Card sx={{ maxWidth: 345 ,border:'1px solid', color:'blueviolet'}}>
      <CardMedia
      component='img'
        sx={{ height: 200 ,objectFit:'contain'}}
        image={product.imageUrl}
        title={product.productTitle}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {product.productTitle}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {product.productDescription}
        </Typography>
        <Typography>{product.status}</Typography>
      </CardContent>
      <CardActions>
        {token &&(
          <>
        <Button size="small" onClick={()=>deleteProduct(product._id)}>Delete</Button>
        <Button size="small" onClick={()=>updateProduct(product)}>update</Button>
        </>
        )}
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
    ))}
    </div>
  )
}

export default Home
