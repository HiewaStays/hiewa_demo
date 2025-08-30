import React from 'react';
import Link from 'next/link';
import { Button } from './ui/button';

const CallToAction = () => {
  return (
    <section className="container mx-auto px-4 py-12 md:py-24">
      <div className="bg-blue-800 text-white rounded-lg p-8 md:p-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Ready to experience the nature?
        </h2>
        <p className="text-lg md:text-xl font-light mb-8">
          Book your memorable stay now to reconnect with nature and yourself.
        </p>
        <Link href="/stays">
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-blue-800 hover:bg-gray-100 transition-colors"
          >
            BOOK NOW
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default CallToAction;