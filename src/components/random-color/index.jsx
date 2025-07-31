import { useState } from "react";

export default function RandomColor() {
	const [typeOfColor, setTypeOfColor] = useState("HEX");
	const [color, setColor] = useState([0, 0, 0]);

	function randomValue(length) {
		return Math.floor(Math.random() * length);
	}

	function generateRandomColor() {
		const r = randomValue(256);
		const g = randomValue(256);
		const b = randomValue(256);
		setColor([r, g, b]);
	}

	function rgbToHex(r, g, b) {
		const toHex = (c) => {
			const hex = c.toString(16);
			return hex.length === 1 ? "0" + hex : hex;
		};
		return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
	}

	return (
		<div
			style={{
				width: "100vw",
				height: "100vh",
				background: rgbToHex(...color),
			}}
		>
			<button
				onClick={() =>
					setTypeOfColor(typeOfColor === "HEX" ? "RGB" : "HEX")
				}
			>
				Create {typeOfColor === "HEX" ? "RGB" : "HEX"} Color
			</button>
			<button onClick={generateRandomColor}>Generate Random Color</button>
			<div
				style={{
					display: "flex",
					justifyContent: "center",
					alignItems: "center",
					color: "#fff",
					fontSize: "60px",
					marginTop: "50px",
					flexDirection: "column",
					gap: "20px",
				}}
			>
				<h3>{typeOfColor + " Color"}</h3>
				<h1>
					{typeOfColor === "HEX"
						? rgbToHex(...color)
						: `rgb(${color[0]},${color[1]}, ${color[2]})`}
				</h1>
			</div>
		</div>
	);
}
