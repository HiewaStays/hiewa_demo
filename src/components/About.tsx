import React from 'react';

const About = () => {
  return (
    <section className="container mx-auto px-4 py-12 md:py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="order-2 md:order-1">
          <img
            src="https://placehold.co/600x400/C0C0C0/FFFFFF?text=About+Image"
            alt="Hiewa Stay"
            className="rounded-lg shadow-lg w-full h-auto"
          />
        </div>
        <div className="order-1 md:order-2 text-center md:text-left">
          <h2 className="text-sm text-gray-500 font-bold uppercase tracking-widest mb-2">
            WELCOME TO HIEWA
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Reconnect with nature and yourself.
          </h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            Hiewa is a unique and enchanting eco-tourism destination nestled in the breathtaking Vanjangi Hills of the Eastern Ghats. Our mission is to offer an authentic and immersive experience, connecting you with nature, culture, and the serene beauty of the region.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We provide a peaceful escape from the hustle and bustle of city life, inviting you to discover the tranquility of a hidden paradise where mountains meet clouds.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;