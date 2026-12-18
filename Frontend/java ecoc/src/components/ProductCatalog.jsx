import React,{useState,useEffect} from 'react'
import ProductList from '../ProductList'
import CategoryFilter from '../CategoryFilter'

function ProductCatalog() {
      const [products, setProducts] = useState([])
      const [categories,setCategories]=useState([])
      const [selectedCategory,setSelectedCategory]=useState(null)
      const [searchTerm,setSearchTerm]=useState("")
      const [sortOrder,setSortOrder]= useState("asc")
      useEffect(() => {
          fetch("http://localhost:8080/api/products")
            .then((response) => {
              if (!response.ok) {
                throw new Error("Network response was not ok: " + response.status);
              }
              return response.json();
            })
            .then((data) => {
              console.log("Fetched products:", data);
              setProducts(data); // 
            })
            .catch((error) => {
              console.error("Fetch error:", error);
            });
             fetch("http://localhost:8080/api/categories")
            .then((response) => {
              if (!response.ok) {
                throw new Error("Network response was not ok: " + response.status);
              }
              return response.json();
            })
            .then((data) => {
              console.log("Fetched products:", data);
              setCategories(data); // ✅ move inside this block
            })
            .catch((error) => {
              console.error("Fetch error:", error);
            })
        }, []);
      
        const handleSearchChange=(event) =>{
          setSearchTerm(event.target.value)
        }
        const handleSortChange=(e)=>{
            setSortOrder(e.target.value)
        }
        const handleCategorySelect=(categoryId)=>{
            setSelectedCategory(categoryId ? categoryId : null)
        }
        const filteredProducts= products.filter(product=>{
         const matchesCategory=selectedCategory?product?.category?.id===selectedCategory:true;

        const matchesSearch= product?.name?.toLowerCase().includes(searchTerm.toLowerCase()) 
        return matchesCategory && matchesSearch;})
        .sort((a,b)=>{
          if(sortOrder==="asc"){
            return a.price-b.price
          }
          else{
            return b.price-a.price
          }
        })
  return (
    <div>
      <div className='container'>
        <h1 className="my-4">Product Catalog</h1>

        <div className='row align-items-center mb-4'>
          <div className= "col-md-3 col-sm-12 mb-2">
            <CategoryFilter categories={categories} onSelect={handleCategorySelect}></CategoryFilter>
          </div>
          <div className='col-md-5 col-sm-12 mb-2'>
            <input type="text" className='form-control' 
            placeholder='Search Products'
            onChange={handleSearchChange}/>
          </div>
          <div className='col-md-4 col-sm-12 mb-2'>
            <select className='form-control' onChange={handleSortChange}>
              <option value="asc">Sort by Price: Low to High</option>
              <option value="desc">Sort by Price: High to Low</option>
            </select>
          </div>
        </div>
        <div>
          {filteredProducts.length ? (
            <ProductList products={filteredProducts} />
          ) : (
            <p>No products found</p>
          )}
        </div> </div>
    </div>
  )
}

export default ProductCatalog
