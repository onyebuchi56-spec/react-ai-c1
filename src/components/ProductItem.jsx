function ProductItem({productName, price}) {
    return (
        <div className="bg-blue-600 py-10 px-4 rounded-3xl">
            <h2 className="text-white font-bold">{productName}</h2>
            <p className="text-white font-medium">{price}</p>
        </div>
    )
}

export default ProductItem;