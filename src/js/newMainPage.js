import "../App.css"
import "../css/newMainPage.css"

import Logo from "../image/tyb logo.png"
import logoblack from "../image/tyblogoblack.jpeg"
import esign1 from "../image/georgeEsign.jpeg"
// import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";

import { useState, useEffect } from "react";
import { Discount } from "@mui/icons-material";

const msme = process.env.REACT_APP_MSME;


function NewMainPage(){

    const data = [
  {
    customer: "Mango hills",
    address: "Yercaud",
    products: [
      { name: "Filter Coffee", price: 230 },
      { name: "Instant Coffee", price: 250 },
      { name: "Pepper", price: 240},
      { name: "Honey", price: 430},
      { name: "Small Combo", price: 650},
      { name: "Big Combo", price: 1200}
    ]
  }]

    // const navigate = useNavigate();

    const [customerType, setCustomerType] = useState("store");
    const [billDate, setBillDate] = useState("");
    const [isCustom, setIsCustom] = useState(false);

    // storecustomer
    const [customerBillNo, setCustomerBillNo] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [customerAddr, setCustomerAddr] = useState("");
    const [customerProduct, setCustomerProduct] = useState("");
    const [customerQty, setCustomerQty] = useState("");
    const [customerPrice, setCustomerPrice] = useState();
    const [customerDiscount, setCustomerDiscount] = useState("");
    const [customerCourierCrg, setCustomerCourierCrg] = useState();
    const [customerBalance, setCustomerBalance] = useState();
    const [customerCart, setCustomerCart] = useState([]);

    //resortCustomer
    const [resortBillNo, setresortBillNo] = useState("");
    const [resortName, setresortName] = useState("");
    const [resortProduct, setresortProduct] = useState("");
    const [resortQty, setresortQty] = useState("");
    const [resortPrice, setresortPrice] = useState();
    const [resortBalance, setresortBalance] = useState();
    const [resortCart, setresortCart] = useState([]);

    //date functionalities
    const currentDate = new Date();
    const date = currentDate.toISOString().split("T")[0];

    useEffect(() => {
        if (!isCustom){
            setBillDate(date);
        }
    }, [isCustom])

    const formatDate = (dateStr) => {
        if(!dateStr) return "";
        const[year, month, day] = dateStr.split("-");
        return `${day}/${month}/${year}`;
    }

    const selectedResort = data.find((c) => c.resortName === resortName);

    const products = selectedResort ? selectedResort.products : [];

    const selectedProduct = products.find((p) => p.name === resortProduct);

    const price = resortName !== "Customer"
        ? (selectedProduct?.price || 0)
        : resortPrice;
    const resorttotalPrice = price*resortQty
    
    

    let customerTotalPrice;
    // if(custunit == "gms"){
    //     custTotalPrice = (custQuanity/1000)*customerPrice
    // }
    // else{
        customerTotalPrice = customerPrice*customerQty
    // }

    // amount to word converion
    function numberToWords(num) {
        const ones = [
            "", "One", "Two", "Three", "Four", "Five",
            "Six", "Seven", "Eight", "Nine", "Ten",
            "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
            "Sixteen", "Seventeen", "Eighteen", "Nineteen"
        ];

        const tens = [
            "", "", "Twenty", "Thirty", "Forty",
            "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
        ];

        function convert(n) {
            if (n < 20) return ones[n];
            if (n < 100)
            return tens[Math.floor(n / 10)] + " " + ones[n % 10];
            if (n < 1000)
            return (
                ones[Math.floor(n / 100)] +
                " Hundred " +
                convert(n % 100)
            );
            if (n < 100000)
            return (
                convert(Math.floor(n / 1000)) +
                " Thousand " +
                convert(n % 1000)
            );
            if (n < 10000000)
            return (
                convert(Math.floor(n / 100000)) +
                " Lakh " +
                convert(n % 100000)
            );
            return (
            convert(Math.floor(n / 10000000)) +
            " Crore " +
            convert(n % 10000000)
            );
        }

        return convert(num) + " Only";
    }


    //adding products functionalities
    const handleAddCustomer = () => {
        if(customerType === "store"){
            if (!customerName || !customerProduct || customerQty <= 0) return;
            const cartItem = {
            id: Date.now(),
            customerName,
            customerAddr,
            customerProduct,
            customerQty,
            customerPrice,
            };
            setCustomerCart([...customerCart, cartItem]);
            // Reset inputs
            setCustomerProduct("");
            setCustomerQty(1);
        }
        else if(customerType === "resort"){
            if (!resortName || !resortProduct || resortQty <= 0) return;
            const newItem = {
            id: Date.now(),
            resortName,
            resortProduct,
            resortQty,
            resortPrice,
            total: resorttotalPrice
            };
            setresortCart([...resortCart, newItem]);
            // Reset inputs
            setresortProduct("");
            setresortQty(1);
        }
    }

    // Delete cart item
    const handleDeleteForCustomers = (id) => {
        setCustomerCart(customerCart.filter((item) => item.id !== id));
    };
    const handleDeleteForResorts = (id) => {
        setresortCart(resortCart.filter((item) => item.id !== id));
    };

    // Final Total
    let grandTotal;
    let resortbalanceSNo;
    let customerbalanceSNo;
    let courierSNo;
    let discountSNo;

    if(resortBalance){
        grandTotal = resortCart.reduce((sum, item) => sum + item.resortTotal, 0);
        grandTotal+=resortBalance;
        resortbalanceSNo = resortCart.length+1;
    }
    else if (resortCart.length != 0) {
        grandTotal = resortCart.reduce((sum, item) => sum + item.resortTotal, 0);
    }
    else if(customerDiscount){
        if(customerDiscount&&customerBalance){
            grandTotal = customerCart.reduce((sum, item) => sum + item.customerTotal, 0);
            grandTotal+=customerBalance
            grandTotal-=customerDiscount;
            customerbalanceSNo = customerCart.length+1;
            discountSNo = customerCart.length+2;
        }
        else if(customerDiscount&&customerCourierCrg){
            grandTotal = customerCart.reduce((sum, item) => sum + item.customerTotal, 0);
            grandTotal+=customerCourierCrg;
            grandTotal-=customerDiscount;
            courierSNo = customerCart.length+1;
            discountSNo = customerCart.length+2;
        }
        else{
            grandTotal = customerCart.reduce((sum, item) => sum + item.customerTotal, 0);
            grandTotal-=customerDiscount;
            discountSNo = customerCart.length+1
        } 
    }
    else if(customerBalance){
        grandTotal = customerCart.reduce((sum, item) => sum + item.customerTotal, 0);
        grandTotal+=customerBalance;
        customerbalanceSNo = customerCart.length+1;
    }
    else if(customerCourierCrg){
        grandTotal = customerCart.reduce((sum, item) => sum + item.customerTotal, 0);
        grandTotal+=customerCourierCrg;
        courierSNo = customerCart.length+1;
    }
    else {
        grandTotal = customerCart.reduce((sum, item) => sum + item.customerTotal, 0);
    }

    const handlePrint = () => {
        window.print();
        // setBillNo(prev => prev + 1);
    };

    return(
        <div>
            <div className="headerContainer">
                <div className="headerTitle">
                    <img src={Logo}></img>
                    <span>The Yercaud Bean</span>
                </div>
                <div className="headerNav">
                    <Link to={"/"} className="navigation">Bill</Link>
                    <Link to={"/newdashboard"} className="navigation">Dashboard</Link>
                    <Link to={"/newcourier"} className="navigation"> Print</Link>
                </div>
            </div>
            <div className="bodyContainer">
                <div className="billOption">
                    <button className={customerType === "store" ? "storeButton selected": "storeButton"} 
                    onClick={()=>setCustomerType("store")}>Store</button>
                    <button className={customerType === "resort" ? "resortButton selected": "resortButton"}
                     onClick={()=>setCustomerType("resort")}>Resort</button>
                    <div className="inputElements">
                        <input className="billNo" placeholder="Bill No"></input>
                        <input className="billDate" type='date' value={billDate} onChange={(e) => setBillDate(e.target.value)} disabled={!isCustom} placeholder="Date"></input>
                        <button onClick={()=>setIsCustom(!isCustom)}>
                            {isCustom ? "Today Date" : "Custom Date"}
                        </button>
                    </div>
                    
                </div>
                <div className="billContent">
                    {customerType === "store" ? (
                        <>
                            <input className="cName" type="text" placeholder="Name"
                                value={customerName} 
                                onChange={(e) => setCustomerName(e.target.value)}>
                            </input>
                            <input className="cAddr" type="text" placeholder="Address"
                                value={customerAddr} 
                                onChange={(e) => setCustomerAddr(e.target.value)}>
                            </input>
                            <input placeholder="Product"></input>
                            <input placeholder="Quantity"></input>
                            <input placeholder="Price"></input>
                            <input className="custBalance" type="text" placeholder="Balance"
                                value={customerBalance}
                                onChange={(e) => setCustomerBalance(Number(e.target.value))}>
                            </input>
                            <input className="custDiscount" type="text" placeholder="Discount"
                                value={customerDiscount}
                                onChange={(e) => setCustomerDiscount(Number(e.target.value))}>
                            </input>
                            <input className="custCourierCharge" type="text" placeholder="Courier Charge"
                                value={customerCourierCrg} 
                                onChange={(e) => setCustomerCourierCrg(Number(e.target.value))}>
                            </input>
                        </>
                    ):(
                        <>
                            <input placeholder="Resort"></input>
                            <input placeholder="Product"></input>
                            <input className="resortQuantity" type="text" placeholder="Qunatity"
                                value={resortQty}
                                onChange={(e) => setresortQty(e.target.value)}>
                            </input>
                            <input placeholder="Price"></input>
                            <input className="resortBalance" type="text" placeholder="Balnce"
                                value={resortBalance}
                                onChange={(e) => setresortBalance(e.target.value)}>
                            </input>
                        </>
                    )}
                </div>
                <div className="commonBillContent">
                    <button onClick={handleAddCustomer}>
                        Add
                    </button>
                    <div>
                        <h3>Items purchased</h3>
                        {
                            customerCart.length === 0 ? (
                                <p>No Items Added</p>
                            ):(
                                <table className="customerProductsDisplay">
                                    <thead>
                                        <tr>
                                        <th>Customer</th>
                                        <th>Product</th>
                                        <th>Qty</th>
                                        <th>Unit Price</th>
                                        <th>Total</th>
                                        <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {customerCart.map((item) => (
                                            <tr key={item.id}>
                                                <td>{item.customerName}</td>
                                                <td>{item.customerProduct}</td>
                                                <td>{item.customerQty}</td>
                                                <td>₹{item.customerPrice}</td>
                                                <td>₹{item.customerTotal}</td>
                                                <td>
                                                <button onClick={() => handleDeleteForCustomers(item.id)}>
                                                    Delete
                                                </button>
                                                </td>
                                            </tr>
                                        ) )}
                                    </tbody>
                                </table>
                            )
                        }
                        {
                            resortCart.length === 0 ? (
                                <p>No Items Added</p>
                            ) : (
                                <table className="customerProductsDisplay">
                                    <thead>
                                        <tr>
                                        <th>Customer</th>
                                        <th>Product</th>
                                        <th>Qty</th>
                                        <th>Price/kg</th>
                                        <th>Total</th>
                                        <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {resortCart.map((item) => (
                                            <tr key={item.id}>
                                                <td>{item.resortName}</td>
                                                <td>{item.resortProduct}</td>
                                                <td>{item.resortQty}</td>
                                                <td>₹{item.resortPrice}</td>
                                                <td>₹{item.resortTotal}</td>
                                                <td>
                                                <button onClick={() => handleDeleteForResorts(item.id)}>
                                                    Delete
                                                </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )
                        }
                    </div>
                    <h2>Total: ₹{grandTotal}</h2>
                    <button onClick={handlePrint}>Print</button>
                    {/* Formatting to print bill */}
                    <div className='printBill'>
                        <div className='billHeader'>
                            Credit Bill
                        </div>
                        <div className='ownerDetails'>
                            <div className='ownerDetailsLeft'>
                                <span>{msme}</span><br/>
                            </div>
                            <div className='ownerDetailsRight'>
                                <img src={logoblack} style={{width: "50px"}}/><br/>
                                <span style={{fontSize:"15px"}}>The Yercaud Bean</span><br/>
                                <span>Lady's seat Rd,</span><br/>
                                <span>Yercaud.</span><br/>
                                9994797824<br/>
                                8489333469
                            </div>
                        </div>
                        <div className='customerDetails'>
                            <div className='toAddr'>
                                <span style={{fontWeight:"bold"}}>BILL NO: </span>{customerBillNo}<br/>
                                <span style={{fontWeight:"bold"}}>BILLING TO:</span> <br/>
                                {customerName ? customerName : resortName}
                                {(customerName ? customerName : resortName) !== "Customer" ? "," : "."}
                                <br />
                                {customerAddr ? customerAddr : "Yercaud"}.
                            </div>
                            <div className='toDate'>
                                <span style={{fontWeight:"bold"}}>BILLING DATE:</span><br/>
                                {formatDate(billDate)}
                            </div>
                        </div>
                        <table className='itemTable'>
                            <tr className='itemDisplayHeader'>   
                                    <td style={{width:"50px"}}>S No.</td>
                                    <td>Description</td>
                                    <td style={{width:"90px"}}>Quantity</td>
                                    <td style={{width:"90px"}}>Unit Price</td>
                                    <td style={{width:"90px"}}>Total Price</td>
                            </tr>
                            {resortCart.map((item, index)  => (
                            <tr key={item.id} className='itemDisplay'>
                                <td style={{textAlign:"center"}}>{index + 1}</td>
                                <td style={{paddingLeft:"5px"}}>{item.resortProduct}</td>
                                <td style={{textAlign:"center"}}>{item.resortQty}</td>
                                <td style={{textAlign:"center"}}>₹{item.resortPrice}</td>
                                <td style={{textAlign:"center"}}>₹{item.resortTotal}</td>
                            </tr>
                            ))}
                            {customerCart.map((item, index)  => (
                            <tr key={item.id} className='itemDisplay'>
                                <td style={{textAlign:"center"}}>{index + 1}</td>
                                <td style={{paddingLeft:"5px"}}>{item.customerProduct}</td>
                                <td style={{textAlign:"center"}}>{item.customerQty}</td>
                                <td style={{textAlign:"center"}}>₹{item.customerPrice}</td>
                                <td style={{textAlign:"center"}}>₹{item.customerTotal}</td>
                            </tr>
                            ))}
                            {resortBalance > 0 &&(
                                <tr>
                                    <td style={{textAlign:"center"}}>{resortbalanceSNo}</td>
                                    <td style={{paddingLeft:"5px"}}>Balance</td>
                                    <td style={{textAlign:"center"}} colSpan={2}>₹{resortBalance}</td>
                                    <td style={{textAlign:"center"}}>₹{resortBalance}</td>
                                </tr>
                            )}
                            {customerBalance > 0 &&(
                                <tr>
                                    <td style={{textAlign:"center"}}>{customerbalanceSNo}</td>
                                    <td style={{paddingLeft:"5px"}}>Balance</td>
                                    <td style={{textAlign:"center"}} colSpan={2}>₹{customerBalance}</td>
                                    <td style={{textAlign:"center"}}>₹{customerBalance}</td>
                                </tr>
                            )}
                            {customerBalance > 0 && customerDiscount > 0 &&(
                                <>
                                <tr>
                                    <td style={{textAlign:"center"}}>{customerbalanceSNo}</td>
                                    <td style={{paddingLeft:"5px"}}>Balance</td>
                                    <td style={{textAlign:"center"}} colSpan={2}>₹{customerBalance}</td>
                                    <td style={{textAlign:"center"}}>₹{customerBalance}</td>
                                </tr>
                                <tr>
                                    <td style={{textAlign:"center"}}>{discountSNo}</td>
                                    <td style={{paddingLeft:"5px"}}>Discount</td>
                                    <td style={{textAlign:"center"}} colSpan={2}>₹{customerDiscount}</td>
                                    <td style={{textAlign:"center"}}>₹{customerDiscount}</td>
                                </tr>
                                </>
                            )}
                            {customerCourierCrg > 0 && customerDiscount > 0 &&(
                                <>
                                <tr>
                                    <td style={{textAlign:"center"}}>{courierSNo}</td>
                                    <td style={{paddingLeft:"5px"}}>Courier Charge</td>
                                    <td style={{textAlign:"center"}} colSpan={2}>₹{customerCourierCrg}</td>
                                    <td style={{textAlign:"center"}}>₹{customerCourierCrg}</td>
                                </tr>
                                <tr>
                                    <td style={{textAlign:"center"}}>{discountSNo}</td>
                                    <td style={{paddingLeft:"5px"}}>Discount</td>
                                    <td style={{textAlign:"center"}} colSpan={2}>₹{customerDiscount}</td>
                                    <td style={{textAlign:"center"}}>₹{customerDiscount}</td>
                                </tr>
                                </>
                            )}
                            {customerCourierCrg > 0 &&(
                                <tr>
                                    <td style={{textAlign:"center"}}>{courierSNo}</td>
                                    <td style={{paddingLeft:"5px"}}>Courier Charge</td>
                                    <td style={{textAlign:"center"}} colSpan={2}>₹{customerCourierCrg}</td>
                                    <td style={{textAlign:"center"}}>₹{customerCourierCrg}</td>
                                </tr>
                            )}
                            {customerDiscount > 0 &&(
                                <tr>
                                    <td style={{textAlign:"center"}}>{discountSNo}</td>
                                    <td style={{paddingLeft:"5px"}}>Discount</td>
                                    <td style={{textAlign:"center"}} colSpan={2}>₹{customerDiscount}</td>
                                    <td style={{textAlign:"center"}}>₹{customerDiscount}</td>
                                </tr>
                            )}
                        </table>
                        <table className='amtTable'>
                            <tr>
                                <td style={{paddingLeft:"5px"}}><span style={{fontWeight:"bold"}}>Amount in words:</span> {numberToWords(grandTotal)}</td>
                                <td style={{width:"90px", textAlign:"center", borderRight:"1px white solid", fontWeight:"bold"}}>Grand Total</td>
                                <td style={{width:"90px", textAlign:"center"}}>{grandTotal}</td>
                            </tr>
                        </table>
                        <div className='footer'>
                            <div className='terms'>
                            <span style={{fontWeight:"bold"}}>Terms & Condition<sup>*</sup></span><br/>
                            Payment must be paid within 15 days from the issue of bill.
                            </div>
                            <div className='signature'>
                                <img src={esign1} style={{width:"70px", marginLeft:"350px"}}/><br/>
                                Signature
                            </div>
                        </div>
                    </div>
            </div>
        </div>
            
    </div>
    )
}

export default NewMainPage;