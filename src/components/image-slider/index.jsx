import { useEffect, useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";
import "./style.css";

export default function ImageSlider({ url, limit = 5, page = 1 }) {
	const [images, setImages] = useState([]);
	const [currentSlide, setCurrentSlide] = useState(0);
	const [errorMsg, setErrorMsg] = useState(null);
	const [loading, setLoading] = useState(false);

	async function fetchImages() {
		try {
			setLoading(true);
			const response = await fetch(`${url}?page=${page}&limit=${limit}`);
			const data = await response.json();
			if (data.length === 0) setErrorMsg("No images found");
			if (data) setImages(data);
		} catch (e) {
			setErrorMsg(e.message);
		}
		setLoading(false);
	}

	useEffect(() => {
		if (url !== "") fetchImages();
		else setErrorMsg("URL is empty");
	}, [url]);

	if (loading) return <div>Loading data ! Please wait</div>;
	if (errorMsg !== null) return <div>Error occured ! {errorMsg}</div>;
	return (
		<div className="container">
			<BsArrowLeftCircleFill
				onClick={() =>
					setCurrentSlide(
						(currentSlide - 1 + images.length) % images.length
					)
				}
				className="arrow arrow-left"
			/>
			{images && images.length
				? images.map((imageItem, index) => (
						<img
							key={imageItem.id}
							alt={imageItem.download_url}
							src={imageItem.download_url}
							className={
								currentSlide === index
									? "current-image"
									: "current-image hide-current-image"
							}
						/>
				  ))
				: null}
			<BsArrowRightCircleFill
				onClick={() =>
					setCurrentSlide((currentSlide + 1) % images.length)
				}
				className="arrow arrow-right"
			/>
			<span className="circle-indicators">
				{images && images.length
					? images.map((_, index) => (
							<button
								key={index}
								className={
									currentSlide === index
										? "current-indicator"
										: "current-indicator inactive-indicator"
								}
								onClick={() => setCurrentSlide(index)}
							></button>
					  ))
					: null}
			</span>
		</div>
	);
}
