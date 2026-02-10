import React, { useState, useEffect } from "react";
import axios from "axios";
import cart from "../logoMain.png";
//import logo from '../assests/logoName.png';
import ReactDOM from "react-dom/client";
import Bill from "../CustomerView/Bill";
import './MyProductList.css';
import SCart from '../assests/addcart_icon.png'


function MyProductList(props) {
    const [itemcount, setItemCount] = useState(0);
    const [selitems] = useState([]);

    const [pcatglist, setPCatgList] = useState([]);
    const [plist, setPList] = useState([]);
    const url=process.env.url;
   
    var cname = "";
    useEffect(() => {
        axios.get(`${url}/product/showproduc`).then((res) => {
            setPList(res.data);

        }).catch((err) => {
            alert(err);
        });
        axios.get(`${url}/productcatg/showproductcatg`).then((res) => {
            setPCatgList(res.data);
        }).catch((err) => {
            alert(err);
        });
    }, []);

    const handleBuyButton = (evt) => {
        var pid = parseInt(evt);
        var status = "";
        axios.get(`${url}/product/showproductstatus/` + pid).then((res) => {
            status = res.data.status;

            if (status === "Active") {
                setItemCount(itemcount + 1);
                plist.map((item) => {
                    if (item.pid === evt) {
                        selitems.push(item);
                    }
                    return item;
                })
            }
            else {
                alert("Product out of stock");
            }
        }).catch((err) => {
            alert(err);
        });
    }

    const handleCheckOutButton = () => {
        // alert("Hello")
        if (selitems.length <= 0) {
            alert("Please Buy Some Product");
        }
        else {
            const root = ReactDOM.createRoot(document.getElementById("root"));
            var ccid = props.data;

            var obj = {
                selitems: selitems,
                cid: ccid
            };
            root.render(<Bill data={obj}></Bill>)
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
    return (
        <div>  
            <hr/>
            <div className="nav_my">
               
                <div className="nav-item">
                    <img src={cart} alt="" />

                </div>
                <div className="nav-item1">
                   
                    <h2>VasTra</h2>
                    <span>Threads of Tradition</span>
                </div>
                <div>




                </div>
                <div className="nav-item3">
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
            
            {/* <Header/> */}
           
            {/* <div className="nav_niche4"> <MySlider /></div> */}
           
            <div>
                <hr />
                <center>
                <h4>Buy Your Product & Shop With us</h4>
                </center>
                <hr />
            </div>
            <div>
                
                <div className="product_cart">

                    {
                        plist.map((item) => (
                            <div className="product_cart_back">
                                {/* <td>{item.pid}  </td> */}
                                <div>
                                    <img src={`${url}/product/getproductimage/` + item.ppicname} height={230} width={200} alt="" />
                                </div>
                                <p  className="product_name">{item.pname}</p>
                                <p className="price">
                                <span className="old-price">₹{item.pprice}</span>
                                <span className="new-price">₹{item.oprice}</span>
                                </p>
                                <div>
                                    {
                                        pcatglist.map((citem) => {

                                            if (item.pcatgid === citem.pcatgid) {
                                                cname = (citem.pcatgname)
                                            }
                                            return citem;
                                        })
                                    }
                                    {cname}
                                </div>
                                <div>
                                    <button type="submit" onClick={() => handleBuyButton(item.pid)}  className="buy_button">Buy</button>
                                </div>
                            </div>
                        ))
                    }
                </div>
                
            </div>
               <hr className="end_line" />
            <div className="footer_page">
                <div className="footer_div3">
                    <div >
                       <center> <h5> About the shop</h5></center>
                       VasTra is your one-stop destination for trendy, comfortable, and affordable clothing.
                    </div>
                    <div>
                    
                       
                    </div>
                </div>
                <hr />
            
            <div className="footer_div2">
                
                <div>
                    <h6>CATEGORIES</h6>
                    Women Ethenic<br />
                    Men Ethenic<br />
                    kids Ethenic<br />
                   
                </div>
                <div>
                    <h6>Channels</h6>
                   VasTra1010@.com<br/>
                   VasTra@trendy
                   
                </div>
                <div>
                    <h6>Location</h6>
                    
                    123 Street name, Indore, Mp<br />
                    0123 456 789 / 0123 456 788<br />

                  
                </div>


            </div>
        </div>
       </div>

    );
} export default MyProductList;


