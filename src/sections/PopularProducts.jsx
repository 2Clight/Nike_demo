import { products } from "../constants";
import  PopularProductCard  from "../components/PopularProductCard";

const PopularProducts = () => {
  return (
    <section id="products" className="max-container max-sm:mt-12">
      <div className="flex flex-col justify-start gap-5">
        <h2 className="font-palanquin text-4xl font-bold">Our <span className="text-coral-red">Popular</span> Products</h2>
        <p className="lg:max-w-lg mt-2 font-montserrat text-slate-gray">Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur obcaecati rem vitae natus omnis ad aspernatur. Dicta, rem. Inventore neque totam maiores rem libero impedit culpa voluptatibus rerum nihil? Nisi?</p>
      </div>
      <div className="grid lg:grid-cols-4 mt-16 sm:grid-cols-2 sm:gap-4 grid-cols-1 gap-14">
      {products.map((product) => (
          <PopularProductCard key={product.name} {...product} />
        ))}
      </div>

      
    </section>
  )
}

export default PopularProducts