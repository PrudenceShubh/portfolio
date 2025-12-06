import "./App.css";

import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/homepage";
import Navebar from "./components/navebar";

function App() {
  return (
    <div className=" flex  justify-center max-sm:flex-none ">
        <div className="w-[42%] max-sm:pl-2 max-sm:w-full  h-screen">
          {/* <Navebar/> */}
        <Routes>
          <Route path="/" element={<Homepage/>}/>          
    </Routes>
        </div>
      </div>
  );
}

export default App;
