import React, { useContext } from 'react'
import ProductContext from '../ProductContext';
import img from '../utills/pubgimg.jpg'
import "./SingleCard.css"


const SingleCard = ({product}) => {
    const {data,setData} = useContext(ProductContext);

    const handleRemove = () => {
        const updated = data.filter((item)=> item.id !== product.id);
        setData(updated)
    };
    
  return (
    <div className="main">
        <button className='removing-button' onClick={handleRemove}>X</button>
        <div className='single-card-number'>
            <div className='content'>
                <p>Product id : {product?.id} </p>
                <h4>{product?.title.substr(0,25)}</h4>
                <p>{product?.body.substr(0,100)}</p>
                <img src={img} alt="" />
                
            </div>
        </div>
      
    </div>
  )
}

export default SingleCard;
