import { useState } from "react";
import data from "./data";
import "./style.css";

export default function Accordion() {
	const [selected, setSelected] = useState(new Set());
	const [multiSelect, setMultiSelect] = useState(false);

	const handleSelection = (id) => {
		if (selected.has(id)) {
			selected.delete(id);
		} else {
			if (!multiSelect) selected.clear();
			selected.add(id);
		}
		setSelected(new Set(selected));
	};

	const toggleMultiSelect = () => {
		setMultiSelect(!multiSelect);
		if (selected.size > 1) setSelected(new Set());
	};

	return (
		<div className="acc-wrapper">
			<h1 className="accordian-header">Accordion Component</h1>
			<button onClick={toggleMultiSelect}>
				{multiSelect ? "Disable" : "Enable"} Multi Selection
			</button>

			<div className="accordian">
				{data && data.length > 0 ? (
					data.map((item) => (
						<div
							key={item.id}
							className="accordian-item"
							onClick={() => handleSelection(item.id)}
						>
							<div className="accordian-title-wrapper">
								<h2 className="accordian-title">
									{item.question}
								</h2>
								<span>+</span>
							</div>
							{selected.has(item.id) && (
								<p className="accordian-content">
									{item.answer}
								</p>
							)}
						</div>
					))
				) : (
					<p className="no-data">No data available</p>
				)}
			</div>
		</div>
	);
}
