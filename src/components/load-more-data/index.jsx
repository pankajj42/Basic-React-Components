import { useEffect, useState } from "react";
import "./styles.css";

export default function LoadMoreData() {
	const [loading, setLoading] = useState(false);
	const [products, setProducts] = useState([]);
	const [count, setCount] = useState(0);
	const [disableButton, setDisableButton] = useState(false);

	async function fetchProducts(limit) {
		try {
			setLoading(true);
			const response = await fetch(
				`https://dummyjson.com/products?limit=${limit}&skip=${
					count * limit
				}`
			);
			const result = await response.json();
			if (result && result.products && result.products.length > 0) {
				setProducts((prevData) => [...prevData, ...result.products]);
				setLoading(false);
			}
			if (products && products.length === 100) setDisableButton(true);
		} catch (e) {
			console.log(e);
			setLoading(false);
		}
	}

	useEffect(() => {
		fetchProducts(10);
	}, [count]);

	if (loading && products.length === 0) {
		return <div>Loading data ! Please wait.</div>;
	}

	return (
		<div className="load-more-container">
			<div className="product-container">
				{products && products.length
					? products.map((item) => (
							<div className="product" key={item.id}>
								<img src={item.thumbnail} alt={item.title} />
								<p>{item.title}</p>
							</div>
					  ))
					: null}
			</div>
			{loading && products.length > 0 ? (
				<p className="loading-text">Loading more products...</p>
			) : null}
			<div className="button-container">
				<button
					disabled={disableButton}
					onClick={() => setCount(count + 1)}
				>
					Load More Products
				</button>
				{disableButton ? <p>You have reached to 100 products</p> : null}
			</div>
		</div>
	);
}
