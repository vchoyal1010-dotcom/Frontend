


import React,{useState,useEffect} from "react";
import axios from "axios";

function ShowBillsMgt()
{
    const [custlist,setCustList] = useState([]);
    const [billdetailslist,setBillDetailsList] = useState([]);
    const [plist,setPList] = useState([]);
    const [setPrevBillId] = useState(0);
    const url=process.env.url;
   
    var pname = "";
    var oprice = 0;
    var total = 0;
    var picname = "";
    var prbid = 0;
    var k = true;

    useEffect(() => {
        // get customer from db
        axios.get(`${url}/customer/getcustomerlist`).then((res)=>{
            setCustList(res.data);
        }).catch((err)=>{
            alert(err);
        })

        // get product details from db
        axios.get(`${url}/product/showproduct`).then((res)=>{
            setPList(res.data);
        }).catch((err)=>{
            alert(err);
        });

        // get total amount from db
        axios.get(`${url}/paymentdetails/showpaymentdetails`).then((res)=>{
            // 
        }).catch((err)=>{
            alert(err);
        });
    },[])

    const handleCustomerSelect=(evt)=>{
        axios.get(`${url}/bill/billshow/`+evt.target.value).then((res) => {
            setBillDetailsList(res.data);
            setPrevBillId(res.data[0].billid);
            prbid = res.data[0].billid;

            // alert("First Bill Id"+res.data[0].billid+"k="+k);
        }).catch((err) => {
            alert(err);
        })
    }
    return(
        <div>
            <center>
                <p>Bill List  for Admin View</p>
                <table>
                    <tr>
                        <td>Customer</td>
                        <td>
                            <select onClick={handleCustomerSelect}>
                                {
                                    custlist.map((item)=>(
                                        <option value={item.CId}>{item.CustomerName+" "+item.CId}</option>
                                    ))
                                }
                            </select>
                        </td>
                    </tr>
                </table>
                <table border={1}>
                    <tr>
                        <th>Bill Id</th>
                        <th>Customer Id</th>
                        <th>Bill Date</th>
                        <th>Product Name</th>
                        <th>Offer Price</th>
                        <th>Product Image</th>
                    </tr>
                    {
                        billdetailslist.map((bitem)=>(
                            <tr style={{backgroundColor:"beige"}}>
                                <td>{bitem.billid}</td>
                                <td>{bitem.cid}</td>
                                <td>{bitem.billdate}</td>
                                {     
                                        //eslint-disable-next-lin

                                    plist.filter((pitem)=>{
                                        if(bitem.pid === pitem.pid)
                                        {
                                            if(bitem.billid!==prbid)
                                            {
                                                prbid = bitem.billid;

                                                total = 0;
                                                k = true;
                                            }
                                            if(bitem.billid === prbid)
                                            {
                                                k = false;
                                            }
                                            pname = pitem.pname;
                                            oprice = pitem.oprice;
                                            total = total + parseInt(pitem.oprice);
                                            picname = pitem.ppicname;
                                        }
                                    })
                                }
                                <td>{pname}</td>
                                <td>{oprice}</td>
                                <td>
                                    <img src={`${url}/product/getproductimage/`+picname} height={100} width={100} alt=""/>

                                    <p style={{backgroundColor:"yellow"}}>
                                        {k===true?'':total}
                                    </p>
                                </td>
                            </tr>
                        ))
                    }
                </table>
            </center>
        </div>
    );
    
}export default ShowBillsMgt;
