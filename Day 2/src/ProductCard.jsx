function ProductCard({age, name}) {
    return(
        <>
        <div className="div">Hi </div>

        <div className="hi">This is from product card component: {name}, Age: {age}</div>
        
        <h1>{name}</h1>
        <p>Age: {age}</p>   
        </>
    )
}

export default ProductCard