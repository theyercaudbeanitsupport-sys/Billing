import { BrowserRouter, Routes, Route } from "react-router-dom";


import NewMainPage from "./js/newMainPage.js"
import NewDashboard from "./js/newDashboard.js";
import NewCourier from "./js/newCourier.js";

function App() {
  return (
    <BrowserRouter basename="/Billing">
       <Routes>
         <Route path="/" element={<NewMainPage />} />
         <Route path="/newdashboard" element={<NewDashboard />} />
         <Route path="/newcourier" element={<NewCourier />} />
       </Routes>
    </BrowserRouter>
  );
}

export default App;
