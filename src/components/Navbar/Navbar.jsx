import { NavLink } from "react-router-dom"
import "./Navbar.css"

function Navbar() {
    return (
        <div className="primary-header py-3 border">
            <div className="container">
                <div className="primary-header-inner">
                    <div className="header-logo d-lg-block">
                        <a href="index.html">
                            {/* <img src="./src/assets/images/logo/logo-1.png" alt="Logo" /> */}
                            <h3>logo</h3>
                        </a>
                    </div>
                    <div className="header-right-wrap">
                        <div className="header-menu-wrap">
                            <div className="mobile-menu-items">
                                <ul className="sub-menu d-flex gap-3">
                                    <NavLink to="/" end className="mega-menu">
                                        Home
                                    </NavLink>
                                    <NavLink to="/about" className="">
                                        About
                                    </NavLink>
                                    <NavLink to="/academic" className="">
                                        Academic
                                    </NavLink>
                                    <NavLink to="/gallery" className="">
                                        Gallery
                                    </NavLink>
                                    <NavLink to="/news" className="">
                                        News
                                    </NavLink>
                                    <NavLink to="/admission" className="">
                                        Admission
                                    </NavLink>
                                    <NavLink to="/contact">
                                        Contact
                                    </NavLink>
                                </ul>
                            </div>
                        </div>
                        {/* <!-- /.header-menu-wrap --> */}
                        <div className="header-right">
                            <div className="header-right-item d-lg-none d-md-block">
                                <a href="#" className="mobile-side-menu-toggle"><i
                                    className="fa-sharp fa-solid fa-bars"></i></a>
                            </div>
                        </div>
                        {/* <!-- /.header-right --> */}
                    </div>
                </div>
                {/* <!-- /.primary-header-inner --> */}
            </div>
        </div >
    )
}

export default Navbar