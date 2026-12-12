import { useState } from "react"
export default function LudoBoard() {
    const [blueMoves, setBlueMoves] = useState(0)
    const [yellowMoves, setYellowMoves] = useState(0)
    const [greenMoves, setGreenMoves] = useState(0)
    const [redMoves, setRedMoves] = useState(0)

    function handleRedMoves() {
        setRedMoves(redMoves + 1)
    }
    function handleBlueMoves() {
        setBlueMoves(blueMoves + 1)
    }
    function handleYellowMoves() {
        setYellowMoves(yellowMoves + 1)
    }
    function handleGreenMoves() {
        setGreenMoves(greenMoves + 1)
    }

    return (
        <>
        <p>Game Begins ! </p>
        <div className="board">
            <p>Blue moves = {blueMoves}</p>
            <button onClick={handleBlueMoves} style={{ backgroundColor: "blue", color: "white" }}>+1</button>
            <p>Yellow moves = {yellowMoves}</p>
            <button onClick={handleYellowMoves} style={{ backgroundColor: "yellow", color: "black" }}>+1</button>
            <p>Green moves = {greenMoves}</p>
            <button onClick={handleGreenMoves} style={{ backgroundColor: "green", color: "white" }}>+1</button>
            <p>Red moves = {redMoves}</p>
            <button onClick={handleRedMoves} style={{ backgroundColor: "red", color: "white" }}>+1</button>
        </div>
        </>
    )
}