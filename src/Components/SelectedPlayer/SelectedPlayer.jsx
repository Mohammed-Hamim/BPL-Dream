import React from 'react';

const SelectedPlayer = ({selectedPlayer, deletePlayer }) => {
    const handleRemove = () => {
        deletePlayer(selectedPlayer)
    }
    return (
        <div className='flex justify-between items-center rounded-2xl border-1 border-gray-400 p-3'>
            <div className='flex gap-2 items-center-safe'>
                <img className='h-[100px] w-[100px] rounded-2xl' src={selectedPlayer.image} alt="" />
                <div>
                    <h1 className='font-bold text-2xl'>{selectedPlayer.name}</h1>
                    <p>{selectedPlayer.playingRole}</p>
                </div>
            </div>
            <div>
                <img onClick={handleRemove} src="https://i.ibb.co.com/Rp2KSFww/Frame.png" alt="" />
            </div>
        </div>
    );
};

export default SelectedPlayer;