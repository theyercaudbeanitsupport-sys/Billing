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
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";


function NewMainPage(){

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
    const [storeProducts, setStoreProducts] = useState([]);

    //resortCustomer
    const [resortBillNo, setresortBillNo] = useState("");
    const [resortName, setresortName] = useState("");
    const [resortCustomerId, setResortCustomerId] = useState("");
    const [resortCustomers, setResortCustomers] = useState([]);
    const [resortProducts, setResortProducts] = useState([]);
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

    const fetchResortCustomers = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/resort-customers`);

            if (!response.ok) {
                throw new Error("Failed to fetch resort customers");
            }

            setResortCustomers(await response.json());
        } catch (error) {
            console.error("Error fetching resort customers:", error);
            setResortCustomers([]);
        }
    };

    const fetchResortProducts = async (customerId) => {
        try {
            const response = await fetch(
                `${API_BASE_URL}/api/resort-customers/${customerId}/products`
            );

            if (!response.ok) {
                throw new Error("Failed to fetch products for resort");
            }

            setResortProducts(await response.json());
        } catch (error) {
            console.error("Error fetching resort products:", error);
            setResortProducts([]);
        }
    };

    const fetchStoreProducts = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/store-customers/products`);

            if (!response.ok) {
                throw new Error("Failed to fetch store products");
            }

            setStoreProducts(await response.json());
        } catch (error) {
            console.error("Error fetching store products:", error);
            setStoreProducts([]);
        }
    };

    useEffect(() => {
        fetchResortCustomers();
        fetchStoreProducts();
    }, []);

    const handleResortCustomerChange = async (event) => {
        const customerId = event.target.value;
        const customer = resortCustomers.find(
            (item) => String(item.resort_customer_id) === customerId
        );

        setResortCustomerId(customerId);
        setresortName(customer?.customer_name || "");
        setresortProduct("");

        if (!customerId) {
            setResortProducts([]);
            return;
        }

        await fetchResortProducts(customerId);
    };

    const formatDate = (dateStr) => {
        if(!dateStr) return "";
        const[year, month, day] = dateStr.split("-");
        return `${day}/${month}/${year}`;
    }

    const selectedProduct = resortProducts.find((product) => {
        if (product.combo_id !== null && product.combo_id !== undefined) {
            return `combo-${product.combo_id}` === resortProduct;
        }

        return `variant-${product.product_variant_id}` === resortProduct;
    });

    const price = selectedProduct ? Number(selectedProduct.price) : 0;
    const selectedResortProductName = selectedProduct
        ? (selectedProduct.combo_id !== null && selectedProduct.combo_id !== undefined
            ? (selectedProduct.combo_name || selectedProduct.product_name)
            : selectedProduct.product_name)
        : "";
    const resorttotalPrice = price * Number(resortQty || 0);

    const selectedStoreProduct = storeProducts.find((item) => {
        if (item.item_type === "combo") {
            return `combo-${item.combo_id}` === customerProduct;
        }

        return `product-${item.product_id}` === customerProduct;
    });

    const selectedStoreProductName = selectedStoreProduct
        ? (selectedStoreProduct.item_name ||
            selectedStoreProduct.combo_name ||
            selectedStoreProduct.product_name)
        : "";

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
            customerProduct: selectedStoreProductName,
            customerQty,
            customerPrice,
            customerTotal: Number(customerPrice || 0) * Number(customerQty || 0),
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
            resortProduct: selectedResortProductName,
            resortQty,
            resortPrice: price,
            resortTotal: resorttotalPrice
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
                            <select
                                value={customerProduct}
                                onChange={(e) => setCustomerProduct(e.target.value)}
                            >
                                <option value="">Select Product</option>
                                {storeProducts.map((item) => {
                                    const itemId = item.item_type === "combo"
                                        ? `combo-${item.combo_id}`
                                        : `product-${item.product_id}`;
                                    const displayName = item.combo_name || item.product_name || item.item_name;

                                    return (
                                        <option key={itemId} value={itemId}>
                                            {displayName}
                                        </option>
                                    );
                                })}
                            </select>
                            <input
                                type="number"
                                placeholder="Quantity"
                                value={customerQty}
                                onChange={(e) => setCustomerQty(Number(e.target.value))}
                            ></input>
                            <input
                                type="number"
                                placeholder="Price"
                                value={customerPrice || ""}
                                onChange={(e) => setCustomerPrice(Number(e.target.value))}
                            ></input>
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
                            <select
                                value={resortCustomerId}
                                onChange={handleResortCustomerChange}
                            >
                                <option value="">Select Resort</option>
                                {resortCustomers.map((customer) => (
                                    <option
                                        key={customer.resort_customer_id}
                                        value={customer.resort_customer_id}
                                    >
                                        {customer.customer_name}
                                    </option>
                                ))}
                            </select>
                            <select
                                value={resortProduct}
                                onChange={(e) => setresortProduct(e.target.value)}
                                disabled={!resortCustomerId}
                            >
                                <option value="">Select Product</option>
                                {resortProducts.map((product) => {
                                    const isCombo = product.combo_id !== null && product.combo_id !== undefined;
                                    const value = isCombo
                                        ? `combo-${product.combo_id}`
                                        : `variant-${product.product_variant_id}`;
                                    const productName = isCombo
                                        ? (product.combo_name || product.product_name)
                                        : product.product_name;

                                    return (
                                        <option key={value} value={value}>
                                            {productName}
                                        </option>
                                    );
                                })}
                            </select>
                            <input className="resortQuantity" type="number" placeholder="Quantity"
                                value={resortQty}
                                onChange={(e) => setresortQty(Number(e.target.value))}>
                            </input>
                            <input type="number" placeholder="Price" value={price || ""} readOnly>
                            </input>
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