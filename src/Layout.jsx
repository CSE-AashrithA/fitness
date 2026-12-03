import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

const Layout = () => {
    const location = useLocation();

    // start each new page at the top
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <div id="content">
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
};

export default Layout;