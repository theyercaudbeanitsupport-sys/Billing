import "../App.css"

import Logo from "../image/tyb logo.png"

// import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";

function NewDashboard(){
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
        </div>
    )
}

export default NewDashboard;