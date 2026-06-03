import { Outlet, Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { MdPets, MdDashboard } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import { GrServices } from "react-icons/gr";
import { TiCog, TiUserAdd } from "react-icons/ti";
import { GiHamburgerMenu } from "react-icons/gi";
import './index.css'

function MainLayout(){
    const { logout } = useContext(AuthContext);
    const [openMenu, setOpenMen] = useState(false);
    const navigate = useNavigate;
    const iconsSize = 45

    function handleLogout(){
        logout();
        navigate('/login');
    }

    return(
        <>
            <aside>
                <button className="closedSideMenu">
                    <GiHamburgerMenu size={50} />
                </button>
                <nav>
                    <Link className="navItem" to="/dashboard"><MdDashboard className="iconMenu" size={iconsSize} /></Link>
                    <Link className="navItem" to="/Pets"><MdPets className="iconMenu" size={iconsSize} /></Link>
                    <Link className="navItem" to="/Owners"><TiUserAdd className="iconMenu" size={iconsSize} /></Link>
                    <Link className="navItem" to="/#"><GrServices className="iconMenu"  size={iconsSize}/></Link>
                    <Link className="navItem" to="/#"><TiCog className="iconMenu" size={iconsSize} /></Link>
                    <Link className="navItem" style={{borderBottom: 0}} to="/#"><FaUsers className="iconMenu" size={iconsSize} /></Link>
                </nav>
            </aside>
            <div className="buttonLogout">
                <button className="buttonRegress" onClick={handleLogout}>Logout</button>
            </div>
        </>
    )
}

export default MainLayout