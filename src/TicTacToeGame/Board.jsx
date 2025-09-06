import React, { useState} from "react";
import Square from "./Square"

const Board = () =>{
    const [state, setState] = useState(Array(9).fill(null));
    //track index
    const [isXTurn, setIsXTurn] = useState(true);

    // to check winner
    const checkWinner = () => {
        const winnerLogic = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6],
        ];

        for(let logic of winnerLogic) {
            const [a,b,c] = logic;
            if(state[a] !==null && state[a] === state[b] && state[a] === state[c]){
                return state[a];
            }   
        }
        return false;
    }

    //check winner
    const isWinner = checkWinner();

    const orignalGame = () => {
        setState(Array(9).fill(null));
    }
    
// bug found that when click to a box if its X but when again clicked it changes to O
    const handleClick = (index) =>{
        //to remove bug
        if(state[index] !==null){
            return;
        }
        const copyState = [...state];   // copy of existing state
        copyState[index] = isXTurn ? "X" : "O";
        setState(copyState);    // pass as new state
        setIsXTurn(!isXTurn);
    };

    console.log("State", state);
    return(
        <div className="board-container">
            {isWinner ? (
            <h4>{isWinner} won the game <button onClick={orignalGame}>Play Again</button></h4> 
            ) : (
            <>
            {/* <h4>Player X please move</h4>  */}
            <h4>Player {isXTurn ? "X" : "O"} please move </h4>
            <div className="board-row">
               <Square onClick={() => handleClick(0)} value={state[0]}/>
               <Square onClick={() => handleClick(1)} value={state[1]}/>
               <Square onClick={() => handleClick(2)} value={state[2]}/>
            </div>
            <div className="board-row">
                <Square onClick={() => handleClick(3)} value={state[3]}/>
                <Square onClick={() => handleClick(4)} value={state[4]}/>
                <Square onClick={() => handleClick(5)} value={state[5]}/>
            </div>
            <div className="board-row">
                <Square onClick={() => handleClick(6)} value={state[6]}/>
                <Square onClick={() => handleClick(7)} value={state[7]}/>
                <Square onClick={() => handleClick(8)} value={state[8]}/>
            </div>
            </>
         )}

         <h2>Tic Tac Toe</h2>
        </div>
    )
}

export default Board;
