import React from 'react';
import BannerBg from '../../assets/bg-shadow.png'
import BannerImg from '../../assets/banner-main.png'

const Banner = () => {
    return (
        <div className="space-y-4 bg-cover flex flex-col items-center justify-between py-[50px]  bg-[#131313] bg-center max-w-11/12 mx-auto my-[50px] rounded-2xl"
            style={{ backgroundImage: `url(${BannerBg})` }}>
            <img src={BannerImg} alt="" />
            <h1 className='md:text-2xl p-3 text-center font-bold text-white'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <p className='text-gray-300'>Beyond Boundaries Beyond Limits</p>
            <button className=' btn  bg-green-200'>Claim free Credit</button>
        </div>
    );
};

export default Banner;