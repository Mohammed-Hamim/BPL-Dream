import React, { useState } from 'react';
import UserIcon from '../../assets/user1.png'
import Flag from '../../assets/flag.png'
import { toast } from 'react-toastify';

const Player = ({ setPurchasedPlayers, purchasedPlayers, playerData, availableBalance, setAvailableBalance }) => {
    const player = playerData;


    const [isSelected, setIsSelected] = useState(false) // state for player selection

    const hanldleSelectPlayer = (player) => {
        const playerPrice = player.price;
       
        if (availableBalance < playerPrice) {
            toast("Not enough money")
            return;
        }
        if(purchasedPlayers.length ===6){
            toast("You can not select more");
            return;
        }
        setIsSelected(true)
        setAvailableBalance(
            availableBalance - playerPrice
        );
        setPurchasedPlayers([...purchasedPlayers, player])


    }


    return (
        <div className='space-y-2 rounded-lg shadow-sm p-3 '>
            <img className='w-full rounded-lg object-cover' src={player.image} alt="" />
            <h2 className='flex items-center gap-2 text-2xl font-bold'> <img src={UserIcon} alt="" /> {player.name}</h2>
            <div className='flex items-center justify-between border-b-1 border-gray-300 pb-2'>
                <div className='flex items-center space-x-2'>
                    <img src={Flag} alt="" />
                    <p>{player.country}</p>
                </div>
                <button className='btn'>{player.playingRole}</button>
            </div>
            <div className='flex justify-between items-center text-xl font-bold'>
                <h2>Rating</h2>
                <p>{player.rating}</p>
            </div>
            <div className='flex justify-between items-center text-sm'>
                <p>{player.battingStyle}</p>
                <p>{player.bowlingStyle}</p>
            </div>
            <div className='flex justify-between items-center'>
                <p>Price: <span>{player.price}</span></p>
                <button disabled={isSelected} onClick={() => hanldleSelectPlayer(player)} className='btn'>{isSelected ? "Selected" : "Choose Player"}</button>
            </div>
        </div>
    );
};

export default Player;