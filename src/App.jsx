
import { ToastContainer } from 'react-toastify';
import './App.css'
import Navbar from './Components/Navber/Navber'
import AvailablePlayers from './Components/AvailablePlayers/AvailablePlayers'
import SelectedPlyers from './Components/SelectedPlayers/SelectedPlyers'
import Banner from './Components/Banner/Banner'
import { Suspense, useState } from 'react'


// Fetching json data using arrow function and async await
const fetchPlayers = async () => {
  const res = await fetch('/players.json');
  return res.json();
}

// Players Promise 
const playersPromise = fetchPlayers()

function App() {
  const [toggle, setToggle] = useState(true) // state for managing toggle
  const [availableBalance, setAvailableBalance] = useState(6000000); // state for mananging available balace
  const [purchasedPlayers, setPurchasedPlayers] = useState([]) // state for purchased players

  const deletePlayer = (p) => {
    // filter for selecting actual clicked data
    const filteredPurchasedPlayers = purchasedPlayers.filter(selectedPlayer => selectedPlayer.name !== p.name)

    //set purchased player after deleting
    setPurchasedPlayers(filteredPurchasedPlayers)
    // add balance of deleted player to available balance
    setAvailableBalance(availableBalance + p.price)
  }

  return (

    <>
      <Navbar availableBalance={availableBalance} ></Navbar>
      <Banner></Banner>

      <div className='max-w-11/12 mx-auto  flex flex-col md:flex-row items-center justify-between mb-3'>
        <p className='text-2xl font-bold'>{
          toggle ? "Available Players" : `Selected Players (${purchasedPlayers.length}/6)`
        }</p>
        <div>
          <button onClick={() => setToggle(true)} className={`${toggle && "bg-[#E7FE29]"} border-1 px-4 py-3 border-r-0 font-bold rounded-l-2xl`}>Available</button>
          <button onClick={() => setToggle(false)} className={`${!toggle && "bg-[#E7FE29]"} border-1 px-4 py-3 border-l-0 font-bold rounded-r-2xl`}>Selected <span>({purchasedPlayers.length})</span></button>
        </div>
      </div>

      { // toggling features for showing different data while clicking on availabe and selected button
        toggle === true ? <Suspense fallback={<div className='flex items-center justify-center '>
          <span className="loading loading-spinner loading-xl"></span>
        </div>}>
          <AvailablePlayers setPurchasedPlayers={setPurchasedPlayers} purchasedPlayers={purchasedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} playersPromise={playersPromise}></AvailablePlayers>
        </Suspense> : <SelectedPlyers
          deletePlayer={deletePlayer}
          setToggle={setToggle}
          purchasedPlayers={purchasedPlayers}
        ></SelectedPlyers>



      }

      <ToastContainer />

    </>
  );
}

export default App
