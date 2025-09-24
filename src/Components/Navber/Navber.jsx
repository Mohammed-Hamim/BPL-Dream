import React from 'react';
import NavImg from '../../assets/logo.png'
import CoinImg from '../../assets/Currency.png'

const Navbar = ({availableBalance}) => {
    return (
        <div className="navbar max-w-11/12 mx-auto flex justify-between items-center">
            <div className="w-[60px] h-[60px]">
                <img src={NavImg} alt="" />
            </div>
            <div className="flex items-center space-x-2 btn">
                <span>{availableBalance}</span>
                <span>Coin</span>
               <img src={CoinImg} alt="" />
            </div>
        </div>
    );
};

export default Navbar;