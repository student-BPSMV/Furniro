
import React from 'react';

const RangePage = () => {
  const cards = [
    {
      image: "/img/imgi_3_range.webp",
      name:"Dinning",
     
    },
    {
      image: "/img/imgi_4_range.webp",
      name:"Living Room",

    },
    {
      image: "/img/imgi_5_range.webp",
      name:"Bedroom",
    },
  ];

  return (
    <div className="w-full px-4 lg:px-8 py-10 mt-7">

      {/* Heading */}
      <h1 className="text-center text-4xl font-bold text-gray-900">
        Browse The Range
      </h1>

      <h2 className="text-center text-xl text-gray-600 mt-2">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </h2>

      {/* Cards Section */}
    {/* Cards Section */}
<section className="w-full max-w-[1600px] mx-auto mt-10">

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

    {cards.map((card, index) => (
      <div
        key={index}
        className="w-full overflow-hidden rounded-xl"
      >

        {/* Card Image */}
        <img
          src={card.image}
          alt={card.name}
          className="block w-full h-[450px] object-cover object-center rounded-xl"
        />

        {/* Card Name */}
        <div className="w-full text-center py-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {card.name}
          </h2>
        </div>

      </div>
    ))}

  </div>
</section>
    </div>
  );
};

export default RangePage;
