import React, { useState, useEffect } from "react";
import axios from "axios";
import cart from "./logoMain.png";
//import logo from './assests/logoName.png';
//import Bill from "../CustomerView/Bill";
import '../src/ProductView/MyProductList.css';
import SCart from './assests/addcart_icon.png';
import { Link } from "react-router-dom";

function Header(props){
     const [itemcount] = useState(0);
    const [selitems] = useState([]);

    const [pcatglist, setPCatgList] = useState([]);
    const [ setPList] = useState([]);
    const url=process.env.url;
  
    useEffect(() => {
        axios.get(`${url}/product/showproduct`).then((res) => {
            setPList(res.data);

        }).catch((err) => {
            alert(err);
        });
        axios.get(`${url}/productcatg/showproductcatg`).then((res) => {
            setPCatgList(res.data);
        }).catch((err) => {
            alert(err);
        });
    });

  
    const handleCheckOutButton = () => {
        // alert("Hello")
        if (selitems.length <= 0) {
            alert("Please Buy Some Product");
        }
     
    }

     const handleSearch = (evt) => {
            if (evt.target.value > 0) {
                axios.get(`${url}/product/showproductbycatgid/` + evt.target.value).then((res) => {
                    setPList(res.data);
                }).catch((err) => {
                    alert(err);
    
                });
            }
            else {
                axios.get(`${url}/product/showproduct`).then((res) => {
                    setPList(res.data);
                }).catch((err) => {
                    alert(err);
                });
            }
        }
    return(
        <>
        <div className="nav">
                       
                        <div className="nav-item">
                            <img src={cart} alt="" />
        
                        </div>
                        <div className="nav-item1">
                           
                            <h2>VasTra</h2>
                            <span>Threads of Tradition</span>
                        </div>
                        <div>
        
        
                            <nav className="back-1">
                                <Link to="/" className="btn ">Home</Link>
                                <Link to="/adminmain" className="btn " >Admin</Link><span></span>
                                <Link to="/customermain" className="btn ">Customer</Link><span></span>
                                <Link to="/vendermain" className="btn">Vender</Link>
                            </nav>
        
        
                        </div>
                        <div className="nav-item2">
                            <span> Search </span>
                            <select onClick={handleSearch} >
                                <option className="search_place" value={0}>Search by Category</option>
                                {
                                    pcatglist.map((pcatgitem) => (
                                        <option value={pcatgitem.pcatgid}>{pcatgitem.pcatgname}</option>
                                    ))
                                }
                            </select>
                        </div> 
                        <div className="nav-item4">
        
                            <button type="submit" onClick={handleCheckOutButton}>
                                <img src={SCart} alt="" />
                            </button>
                            <label>{itemcount}</label>
                        </div>
                          
        
                    </div>
        
        </>
    );
}

export default Header;