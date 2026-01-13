import React, { useState } from 'react'
import { MdDeleteForever } from 'react-icons/md';

const Usestatetask2 = () => {
    const [products, setProducts] = useState([])
    const getRandomColor = () => {
        return "#" + Math.floor(Math.random() * 1111111);
    };

    const fetchdata = async () => {
        try {
            const data = await fetch("https://fakestoreapi.com/products")
            const res = await data.json()
            // console.log(res);
            setProducts(res)
        } catch (error) {
            console.log(error.message);
        }
    }
    const deleteitem=(id)=>{
        console.log(id);
        const res=products.filter((ele)=>ele.id!==id)
        setProducts(res)
        
    }
    const deletedata=()=>{
        setProducts([])
    }
    console.log(products);
    return (
        <div className='cardhome'>
            
            {
                products.map((ele) => {
                    const cardColor=getRandomColor()
                    return <div className="card" >
                        <div className="top">
                            <div className="random" style={{backgroundColor:cardColor}}></div>
                            <div className="lefttop">
                                <p>{(ele.title).slice(0,10) }</p>
                                <p>{(ele.description).slice(0,38)}</p>
                            </div>
                            <div className="righttop">
                                <span>${Math.round(ele.price)}</span>
                            </div>
                            </div>
                            <div className="mid">
                                <img src={ele.image} alt="" />
                            </div>
                            <div className="bottom">
                                <div className="rate">●●●●●</div>
                                <div className='rate' style={{color:cardColor}}>{"●".repeat(Math.round(ele.rating.rate))}</div>
                                <div className="button">
                                    <button onClick={()=>deleteitem(ele.id)}>delete<MdDeleteForever size={15}/></button>
                                </div>
                            </div>
                        </div>
                })
            }
            {
                products.length===0?<button onClick={fetchdata} >click</button>:<button className='closebtn' onClick={deletedata}>close</button>
            }
        </div>
    )
}

export default Usestatetask2