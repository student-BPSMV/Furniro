import React from 'react';

const Products = () => {

  const products = [
    {
      id: 1,
      image: "/img/imgi_6_product-syltherine.0zdc9h5_x58aq.webp",
      category: "Syltherine",
      name: "Stylish cafe chair",
      description: "Rp 2.500.000"
    },
    {
      id: 2,
      image: "/img/imgi_7_product-leviosa.3uc4p5p2mk1v2.webp",
      category: "Leviosa",
      name: "Stylish cafe chair",
      description: "Rp 2.500.000"
    },
    {
      id: 3,
      image: "/img/imgi_8_product-lolito.0fel5lzr4b-1t.webp",
      category: "Lolito",
      name: "Luxury big sofa",
      description: "Rp 7.000.000"
    },
    {
      id: 4,
      image: "/img/imgi_10_product-grifo.151rvs_zw9tkp.webp",
      category: "Grifo",
      name: "Night Lamp",
      description: "Rp 1.500.000"
    },
    {
      id: 5,
      image: "/img/imgi_11_product-muggo.0_25_tq1cozr-.webp",
      category: "Muggo",
      name: "Small mug",
      description: "Rp 150.000"
    },
    {
      id: 6,
      image: "/img/imgi_12_product-pingky.2c6rldt3rylnz.webp",
      category: "Pingky",
      name: "Cute bed set",
      description: "Rp 7.000.000"
    },
    {
      id: 7,
      image: "/img/imgi_13_product-potty.33rylfl11jqmm.webp",
      category: "Potty",
      name: "Minimlist flower pot",
      description: "Rp 500.000"
    },
    {
      id: 8,
      image: "/img/imgi_9_product-respira.40n6nxi5utpm-.webp",
      category: "Respira",
      name: "Outdoor bar table set",
      description: "Rp 10.000.000"
    }
  ];

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 py-12">

      {/* Heading */}
      <h1 className="text-center text-4xl font-bold text-gray-900 mb-10">
        Our Products
      </h1>

      {/* Products Grid */}
      <section className="w-full max-w-[1600px] mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {products.map((product) => (

            <div
              key={product.id}
              className="w-full bg-white overflow-hidden  hover:shadow-lg transition duration-300"
            >

              {/* Product Image */}
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-68 object-cover object-center"
              />

              {/* Product Details */}
              <div className="p-5 bg-gray-100">

                <h2 className="text-2xl tracking-wide text-gray-900 font-bold mb-2">
                  {product.category}
                </h2>

                <h3 className="text-md font-semibold text-gray-400 mb-3">
                  {product.name}
                </h3>

                <p className="text-xl font-semibold text-gray-900 leading-relaxed mb-4">
                  {product.description}
                </p>

                {/* Learn More */}
                
              </div>

            </div>

          ))}

        </div>

      </section>

      <button className="flex items-center mx-auto mt-8 px-20 py-3 bg-white text-[#B88E2F] border-1 border-[#B88E2F] font-semibold transition duration-300">
        Show More
      </button>

    </div>
  );
};

export default Products;
