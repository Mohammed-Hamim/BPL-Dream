import React from 'react';
import SelectedPlayer from '../SelectedPlayer/SelectedPlayer';

const SelectedPlyers = ({ purchasedPlayers, deletePlayer,setToggle }) => {
    console.log(purchasedPlayers)
    return (
        <div className='max-w-11/12 mx-auto flex flex-col gap-2'>
            {
                purchasedPlayers.map(selectedPlayer => <SelectedPlayer
                    deletePlayer={deletePlayer}
                    selectedPlayer={selectedPlayer}>

                </SelectedPlayer>)
            }

            <div className='mt-5'>
                <button onClick={()=>setToggle(true)} className='btn font-bold border-1 rounded-2xl bg-amber-300'>
                    Add More Players
                </button>
            </div>
        </div>
    )
};

export default SelectedPlyers;