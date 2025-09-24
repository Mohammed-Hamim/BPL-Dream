import React, { use } from 'react';
import Player from '../Player/Player';

const AvailablePlayers = ({ setPurchasedPlayers, purchasedPlayers, playersPromise, availableBalance, setAvailableBalance }) => {
    const playersData = use(playersPromise);

    return (

        <div className='max-w-11/12 mx-auto grid grid-cols-1 md:grid-cols-3 gap-3'>
            {
                playersData.map(playerData => <Player
                    setPurchasedPlayers={setPurchasedPlayers}
                    purchasedPlayers={purchasedPlayers}
                    setAvailableBalance={setAvailableBalance}
                    availableBalance={availableBalance}
                    key={playerData.id}
                    playerData={playerData}></Player>)
            }
        </div>
    );
};

export default AvailablePlayers;