import React from 'react';
import { Button } from './ui/button';
import Link from 'next/link';

const HighlightCard = ({ title, imageSrc, description, link }: { title: string; imageSrc: string; description: string; link: string; }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform transform hover:scale-105">
      <img src={imageSrc} alt={title} className="w-full h-64 object-cover" />
      <div className="p-6 text-center">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        <Link href={link}>
          <Button variant="secondary" className="bg-gray-200 text-gray-800 hover:bg-gray-300">
            VIEW MORE
          </Button>
        </Link>
      </div>
    </div>
  );
};

const Highlights = () => {
  return (
    <section className="container mx-auto px-4 py-12 md:py-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <HighlightCard
          title="STAYS"
          imageSrc="https://placehold.co/600x400/96B8A2/FFFFFF?text=Huts"
          description="Find your perfect home away from home with our range of stay options, from cozy huts to luxury tents."
          link="/stays"
        />
        <HighlightCard
          title="TRAILS"
          imageSrc="https://placehold.co/600x400/D9BF91/FFFFFF?text=Trail"
          description="Embark on thrilling hikes and nature walks. Our trails lead to breathtaking views and serene spots."
          link="/trails"
        />
        <HighlightCard
          title="PACKAGES"
          imageSrc="https://placehold.co/600x400/D4A9A6/FFFFFF?text=Package"
          description="Explore our curated packages for a complete and unforgettable eco-tourism experience."
          link="/contact"
        />
      </div>
    </section>
  );
};

export default Highlights;