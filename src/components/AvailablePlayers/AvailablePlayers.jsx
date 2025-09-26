import React, { use } from "react";
import userImg from "../../assets/user-1.png"

const AvailablePlayers = ({ playersPromise }) => {
  const playerData = use(playersPromise);
  console.log(playerData);

  return (
    <div className="max-w-[1200px] mx-auto grid-cols-1 grid md:grid-cols-2 xl:grid-cols-3 gap-4">

    {
        playerData.map(player=><div className="card bg-base-100 shadow-sm p-4">
        <figure>
          <img
            src={player.player_image}
            alt="Player Image"
            className="w-full h-[300px] object-cover"
          />
        </figure>
        <div className="mt-4">
            <div className="flex">
                  <img src={userImg} alt="" /><h2 className="card-title ml-2">{player.player_name}</h2>
            </div>

            <div className="flex justify-between mt-4 border-b-1 pb-2 border-gray-400">
                <span className="ml-2">{player.player_country}</span>
                <button className="btn">{player.playing_role}</button>
            </div>

            <div className="flex justify-between font-bold">
                <span>Rating</span>
                <span>{player.rating}</span>

            </div>

            <div className="flex justify-between mt-4">
                <span className=" font-bold">{player.bating_style}</span>
                <span>{player.bowling_style}</span>

            </div>


          <div className="card-actions mt-4 flex justify-between items-center">
            <p className="font-bold">Price: ${player.price}</p>
            <button className="btn">Choose Player</button>
          </div>
        </div>
      </div>)
    }



      
    </div>
  );
};

export default AvailablePlayers;
