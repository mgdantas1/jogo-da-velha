import { useState } from "react";

function Square({ value, onSquareClick }) {    
    return <button className="square" onClick={onSquareClick}>{value}</button>
}

export default function Board() {
    const [xIsNext, setXIsNext] = useState(true);
    const [squares, setSquares] = useState(Array(9).fill(null));
    const winner = calculateWinner(squares);

    let status;
    if (winner) {
        status = "Winner: " + winner;
    } else {
        status = "Next player: " + (xIsNext ? "X" : "O");
    }

    function handleClick(i) {
        if (squares[i] || calculateWinner(squares)) {
            return
        }
        const nextSquare = squares.slice();
        if (xIsNext) {
            nextSquare[i] = "X";
        } else {
            nextSquare[i] = "O";
        }
        setSquares(nextSquare);
        setXIsNext(!xIsNext);
    };
    
    return (
        <>
            <div className="status">{status}</div>
            <div className="board-row">
                <Square value={squares[0]} onSquareClick={() => handleClick(0)}/>
                <Square value={squares[1]} onSquareClick={() => handleClick(1)}/>
                <Square value={squares[2]} onSquareClick={() => handleClick(2)}/>
            </div>
            <div className="board-row">
                <Square value={squares[3]} onSquareClick={() => handleClick(3)}/>
                <Square value={squares[4]} onSquareClick={() => handleClick(4)}/>
                <Square value={squares[5]} onSquareClick={() => handleClick(5)}/>
            </div>
            <div className="board-row">
                <Square value={squares[6]} onSquareClick={() => handleClick(6)}/>
                <Square value={squares[7]} onSquareClick={() => handleClick(7)}/>
                <Square value={squares[8]} onSquareClick={() => handleClick(8)}/>
            </div>
        </>
    );
}


function calculateWinner(squares) {
    const lines = []
    
    // criando o tabuleiro
    let indice = 0
    for (let i = 0; i < 3; i++) {
        lines.push([]);
        for (let c = 0; c < 3; c++) {
            lines[i].push(indice);
            indice++;
        }
    }

    let vencedor = null;
    for (let i = 0; i < 3; i++) {
        // verificando na linha
        if (squares[i][0] && squares[i][0] === squares[i][1] && squares[i][0] === squares[i][2]) {
            vencedor = squares[i][0];
            return
        }
    }
    // verificando na diagonal
    if (squares[0][0] && squares[0][0] === squares[1][1] && squares[2][2]) {
        vencedor = squares[0][0]
    } 
    if (squares[0][2] && squares[0][2] === squares[1][1] && squares[2][0]) {
        vencedor = squares[0][2]
    } 
    return vencedor;
}
