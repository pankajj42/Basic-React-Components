import { useEffect, useState } from "react";
import "./styles.css";

function Square({ value, onClick }) {
	return (
		<button onClick={onClick} className="square">
			{value}
		</button>
	);
}

export default function TicTacToe() {
	const [squares, setSquares] = useState(Array(9).fill(""));
	const [isXTurn, setIsXTurn] = useState(true);
	const [status, setStatus] = useState("");

	function getWinner(squares) {
		// 0 1 2
		// 3 4 5
		// 6 7 8
		const winningPatterns = [
			[0, 1, 2],
			[3, 4, 5],
			[6, 7, 8],
			[0, 3, 6],
			[1, 4, 7],
			[2, 5, 8],
			[0, 4, 8],
			[2, 4, 6],
		];

		for (let i = 0; i < winningPatterns.length; i++) {
			const [x, y, z] = winningPatterns[i];

			if (
				squares[x] &&
				squares[x] === squares[y] &&
				squares[x] === squares[z]
			)
				return squares[x];
		}

		return null;
	}

	function handleClick(getCurrentSquare) {
		let cpySquares = [...squares];
		if (getWinner(cpySquares) || cpySquares[getCurrentSquare]) return;
		cpySquares[getCurrentSquare] = isXTurn ? "X" : "O";
		setIsXTurn(!isXTurn);
		setSquares(cpySquares);
	}

	function handleRestart() {
		setIsXTurn(true);
		setSquares(Array(9).fill(""));
	}

	useEffect(() => {
		if (!getWinner(squares) && squares.every((item) => item !== "")) {
			setStatus(`This is a draw ! Please restart the game`);
		} else if (getWinner(squares)) {
			setStatus(
				`Winner is ${getWinner(squares)}. Please restart the game`
			);
		} else {
			setStatus(`Next player is ${isXTurn ? "X" : "O"}`);
		}
	}, [squares, isXTurn]);

	console.log(squares);

	return (
		<div className="tic-tac-toe-container">
			{Array(3)
				.fill(null)
				.map((_, rowIndex) => (
					<div className="row" key={rowIndex}>
						{Array(3)
							.fill(null)
							.map((_, colIndex) => {
								const index = rowIndex * 3 + colIndex;
								return (
									<Square
										key={index}
										value={squares[index]}
										onClick={() => handleClick(index)}
									/>
								);
							})}
					</div>
				))}
			<h1>{status}</h1>
			<button onClick={handleRestart}>Restart</button>
		</div>
	);
}
