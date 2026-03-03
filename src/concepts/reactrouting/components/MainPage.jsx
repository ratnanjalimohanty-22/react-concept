import { Outlet } from "react-router-dom"
import Navbar from "./NavBar"


const Mainpage=()=>{
    return(
        <div>
<Navbar/>
<Outlet />
</div>
    )
}
export default Mainpage