import { useRef } from "react";

export default function ScrollToSection() {
	const ref = [useRef(), useRef(), useRef(), useRef(), useRef()];

	const data = [
		{
			label: "First Card",
			style: {
				width: "100%",
				height: "600px",
				background: "red",
			},
		},
		{
			label: "Second Card",
			style: {
				width: "100%",
				height: "600px",
				background: "grey",
			},
		},
		{
			label: "Third Card",
			style: {
				width: "100%",
				height: "600px",
				background: "blue",
			},
		},
		{
			label: "Fourth Card",
			style: {
				width: "100%",
				height: "600px",
				background: "green",
			},
		},
		{
			label: "Fifth Card",
			style: {
				width: "100%",
				height: "600px",
				background: "orange",
			},
		},
	];

	function handleScrollToSection(index) {
		let pos = ref[index].current.getBoundingClientRect().top;

		window.scrollTo({
			top: pos,
			behavior: "smooth",
		});
	}

	return (
		<div>
			<h1>Scroll to a particular section</h1>
			{data.map((_, index) => (
				<button
					key={index}
					onClick={() => handleScrollToSection(index)}
				>
					Scroll To Section {index + 1}
				</button>
			))}
			{data.map((dataItem, index) => (
				<div key={index} ref={ref[index]} style={dataItem.style}>
					<h3>{dataItem.label}</h3>
				</div>
			))}
		</div>
	);
}
