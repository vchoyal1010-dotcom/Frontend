import React,{useState,useEffect} from "react";

import ReactDOM from "react-dom/client";
import BillById from "./BillByID";
 import MyProductList from "../ProductView/MyProductList";
import MainPage from "../MainPage";


function CustomerHome(props)
{
    const[setCustomerName]=useState();
    const[isshowplist,setIsShowPList]=useState(false);
    const[isshowbill,setIsShowBill]=useState(false);
    const url=process.env.url;
   

    useEffect(()=>{
        var obj=JSON.parse(sessionStorage.getItem('sessionauth'));
        if(obj!==undefined && obj!=null)
        {
            //alert(obj.username);
            setCustomerName(obj.cuserfullname);
        }else{
           // alert('Customer Session expired');
        }
    })

  

    const handleLogOut=()=>{
        sessionStorage.removeItem('sessionauth');
        alert("Customer Session Closed");

        const root=ReactDOM.createRoot(document.getElementById("root"));
        root.render(<MainPage/>)
    }
    function togleShoping(){
        setIsShowPList((isshowplist)=>!isshowplist);
    }
    function togleBill(){
        setIsShowBill((isshowbill)=>!isshowbill);
    }
    return(
        <div>
            <center>
                <div className="second_front">
            {/* <p>Current Session Running For {customername}</p> */}
            <h4 className="ab">Customer Home Page</h4>
            <h5>Customer Id {props.data.cid}</h5> 
            <h5>Welcome <b>{props.data.cfname}</b></h5>
            <img src={`${url}/customer/getimage/`+props.data.cpicname} height={100} width={100} alt=""/>

            <button type="submit" onClick={togleShoping} className="btn btn-success" style={{marginLeft:20}}>Shopping</button>

            <button type="submit" className="btn btn-primary" onClick={togleBill} style={{marginLeft:20}}>Show Bill</button>
            <button type="submit" className="btn btn-secondary" style={{marginLeft:20}} onClick={handleLogOut}>Logout</button>
            </div>
             </center>
            {/* bellow code to show hide product list component */}
            <div>
                {
                isshowplist &&
                  <MyProductList data={props.data.cid}></MyProductList>
                }
                 {/* bellow code to show hide bill component */}

                  {
                    isshowbill &&
                    <BillById data={props.data.cid}></BillById>

                }  

                </div>
                <h4 style={{backgroundColor:"rgb(15, 49, 78)",fontSize:15,height:"21px",color:"white"}}>
                    Your trust is our Responsibility </h4>
                
           
            {/* <MySlider/> */}
        </div>
    );
}export default CustomerHome;


