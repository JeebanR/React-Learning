import React from 'react';
import Header from "./components/Header/Header"
import Footer from './components/Footer/Footer';
import { Outlet } from 'react-router-dom';

//Why we are doing this
//As the name says if we want to give a layout menas we want some things will be stay consstant and others will just change dynamically
// we can achieve this by using outlet
//And if you are using layour, then you have to mention in the index file that you are using layout
function Layout(){
    return (  <>
        <Header/>
        <Outlet/>
        <Footer/>
    </>);
  
}

export default Layout;