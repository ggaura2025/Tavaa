import React from 'react';
import Header from '../Pages/Shared/Header';
import { Outlet } from 'react-router-dom';
import Footer from '../Pages/Shared/Footer';

const Layout = () => {
    return (
        <div>
            <div>
                <Header/>
            </div>
            <div>
                <Outlet></Outlet>
            </div>
            <div>
                <Footer/>
            </div>
        </div>
    );
};

export default Layout;