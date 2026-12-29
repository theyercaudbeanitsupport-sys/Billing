import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';

// import logo from "../image/tybwhitelogo.png";
import HomeIcon from "@mui/icons-material/Home";
import "../css/newCourier.css"
import districts from "../data/statesAndDistricts.json"
import Logo from "../image/tyb logo.png";
import { Link } from "react-router-dom";


function NewCourier() {

    const states = Object.keys(districts);

    const [name, setName] = useState();
    const [addr, setAddr] = useState();
    const [state, setState] = useState();
    const [district, setDistrict] = useState();
    const [ph, setPh] = useState();
    const [pincode, setPincode] = useState();

    const handleCourierAddr = () => {
        window.print();
    }

    return(
        <div>
            <div className="headerContainer">
                <div className="headerTitle">
                    <img src={Logo} alt="The Yercaud Bean logo" />
                    <span>The Yercaud Bean</span>
                </div>
                <div className="headerNav">
                    <Link to="/" className="navigation">Bill</Link>
                    <Link to="/newdashboard" className="navigation">Dashboard</Link>
                    <Link to="/newcourier" className="navigation">Print</Link>
                </div>
            </div>
            <div>
            <div className="mainPage">
                <h2>Courier Address Printing</h2>
                    <div className="inputDetails">
                        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)}></input>
                        <textarea style={{marginBottom:"10px"}} placeholder="Address" rows="4" cols="10" value={addr} onChange={(e) => setAddr(e.target.value)} ></textarea>
                        
                        <select value={state} onChange={(e)=>{setState(e.target.value)}}>
                            <option value="">Select State</option>
                            {states.map((state) => (
                                <option key={state} value={state}>
                                    {state}
                                </option>
                            ))}
                        </select>     

                        <select value={district} onChange={(e)=>{setDistrict(e.target.value)}} disabled={!state}>
                            <option value="">Select District</option>
                            {state && districts[state].map((district) => (
                                <option key={district} value={district}>
                                    {district}
                                </option>
                            ))}
                        </select>            
                        

                        <input placeholder="Pincode" value={pincode} onChange={(e) => setPincode(e.target.value)} ></input>

                        <input placeholder="Phone number" type="tel" maxLength={10} value={ph} onChange={(e) => setPh(e.target.value)} ></input>
                    </div>
                    
                    <button onClick={handleCourierAddr} style={{position:"relative", zIndex:"10000", marginLeft:"10px"}}>Print</button>

                    {/* Formatting to print addr */}
                    <div className='addrPrint'>
                        <div className='fromAddr'>
                            From<br></br>
                            The Yercaud Bean,<br></br>
                            Lady's seat Rd,<br></br>
                            Yercaud.<br></br>
                            Ph. no: 9994797824
                        </div>
                        <div className='toAddr'>
                            To<br></br>
                            {name}<br></br>
                            <span style={{ whiteSpace: "pre-line" }}>{addr?.replace(/,\s*/g, ",\n")},<br></br></span>
                            {district},<br></br>
                            {state},<br></br>
                            {pincode}.<br></br>
                            Ph. no: {ph}
                            
                        </div>
                    </div>
                </div>
            </div>
        </div>
            
            
    )
}

export default NewCourier;