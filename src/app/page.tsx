
"use client";
import React from 'react';
import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
  <title>Al Suwaidi International Garage | Dubai Car Repair & Service</title>
  <meta name="description" content="Al Suwaidi International Garage in Dubai offers expert car repair, maintenance, AC service, exhaust repair, and more. Trusted automotive professionals for all makes and models." />
  <meta name="keywords" content="Dubai garage, car repair Dubai, car service Dubai, auto repair, AC service, exhaust repair, brake service, oil change, Umm Ramool garage, Al Suwaidi International Garage" />
  <meta name="author" content="Al Suwaidi International Garage" />
  <meta name="robots" content="index, follow" />
  <meta property="og:title" content="Al Suwaidi International Garage | Dubai Car Repair & Service" />
  <meta property="og:description" content="Expert car repair and maintenance in Dubai. Engine, AC, exhaust, brakes, and more. Trusted by customers for quality and service." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://alsuwaidigarge.com" />
  <meta property="og:image" content="/logoalsaud.png" />
  <meta property="og:locale" content="en_US" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Al Suwaidi International Garage | Dubai Car Repair & Service" />
  <meta name="twitter:description" content="Expert car repair and maintenance in Dubai. Engine, AC, exhaust, brakes, and more." />
  <meta name="twitter:image" content="/logoalsaud.png" />
  <link rel="canonical" href="https://alsuwaidigarge.com" />
  <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className="bg-gray-900 text-gray-200 font-sans">
      {/* Navbar */}
      <nav className="w-full bg-gray-950 bg-opacity-90 fixed top-0 left-0 z-20 shadow-md">
        <div className="container mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between">
          <div className="flex items-center gap-2 mb-2 sm:mb-0">
            <span className="text-lg sm:text-xl font-extrabold text-red-600 tracking-wide">Al Suwaidi International Garage</span>
          </div>
          <ul className="flex flex-wrap gap-4 sm:gap-6 text-base font-medium">
            <li><a href="#" className="hover:text-red-500 transition-colors">Home</a></li>
            <li><a href="#services" className="hover:text-red-500 transition-colors">Services</a></li>
            <li><a href="#gallery" className="hover:text-red-500 transition-colors">Gallery</a></li>
            <li><a href="#contact" className="hover:text-red-500 transition-colors">Contact</a></li>
          </ul>
        </div>
      </nav>
      <main className="pt-16">
  {/* Hero Section */}
  <div className="relative h-[50vh] sm:h-[70vh] md:h-[85vh] flex items-center justify-center text-white text-center overflow-hidden">
          {/* Background Image with Overlay */}
          <img
            src="/test.jpg"
            alt="Test Image"
            className="absolute inset-0 z-0 w-full h-full object-cover"
            style={{ opacity: 1 }}
          />
          <div className="relative z-10 px-4 sm:px-8">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-4 leading-tight tracking-wider">
              Al Suwaidi International Garage
            </h1>
              <p className="text-lg md:text-2xl font-light mb-8 max-w-3xl mx-auto text-white">
                Your Trusted Partner for Professional Car Care in Dubai.
              </p>
            <a href="#contact" className="inline-block" aria-label="Book an Appointment">
              <button
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-colors duration-300 transform hover:scale-105"
              >
                Book an Appointment
              </button>
            </a>
          </div>
        </div>

        {/* About Us Section */}
        <section className="py-16 sm:py-20 bg-gray-800">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-red-600 mb-6">About Our Garage</h2>
            <p className="text-lg sm:text-xl max-w-4xl mx-auto leading-relaxed">
              Welcome to Al Suwaidi International Garage, recognized as one of the <strong>best garage repair shops in Dubai</strong> for all your automotive needs. We specialize in <strong>car repair Dubai</strong>, <strong>car service Dubai</strong>, and <strong>auto maintenance</strong> for all makes and models. Our certified and experienced technicians use state-of-the-art diagnostic equipment to ensure your vehicle is running at its best.<br /><br />
              Whether you need <strong>engine repair</strong>, <strong>brake service</strong>, <strong>AC repair</strong>, <strong>exhaust replacement</strong>, or <strong>oil change</strong>, we deliver top-tier automotive services with a focus on quality, transparency, and customer satisfaction. From routine maintenance to complex repairs, we handle every job with the utmost professionalism.<br /><br />
              Choose Al Suwaidi International Garage for reliable, affordable, and expert car care in Dubai. Experience why our customers rate us as the <strong>best garage in Umm Ramool Dubai</strong> and trust us for their <strong>car repair and service</strong> needs.
            </p>
          </div>
        </section>

  {/* Services Section */}
  <section id="services" className="py-16 sm:py-20 bg-gray-900">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">Our Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {/* Service Card 1 */}
              <div className="bg-gray-800 rounded-xl shadow-lg p-8 transition-transform transform hover:scale-105">
                <div className="mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-red-600" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-11v-2h2v2h-2zm0 4h2V9h-2v6z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white">Engine Diagnostics & Repair</h3>
                <p className="text-gray-400">
                  Comprehensive repair for all engine types.
                </p>
              </div>

              {/* Service Card 2 */}
              <div className="bg-gray-800 rounded-xl shadow-lg p-8 transition-transform transform hover:scale-105">
                <div className="mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-red-600" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-2h2v2h-2zm0-4h2V7h-2v6z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white">Brake & Suspension Services</h3>
                <p className="text-gray-400">
                  Ensure your safety with our expert brake inspections, repairs, and suspension tuning.
                </p>
              </div>
              
              {/* Service Card 3 */}
              <div className="bg-gray-800 rounded-xl shadow-lg p-8 transition-transform transform hover:scale-105">
                <div className="mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-red-600" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM12 6.5l-4 4h8l-4-4zm0 11l-4-4h8l-4 4z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white">Oil Change & Fluid Check</h3>
                <p className="text-gray-400">
                  Quick and efficient oil changes and fluid checks to keep your car healthy and running smoothly.
                </p>
              </div>

                {/* Service Card 4 */}
                <div className="bg-gray-800 rounded-xl shadow-lg p-8 transition-transform transform hover:scale-105">
                  <div className="mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-red-600" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4 17v2h16v-2H4zm0-7v2h16V10H4zm0-7v2h16V3H4z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-white">Exhaust Repair & Replacement</h3>
                  <p className="text-gray-400">
                    Professional exhaust system repair and replacement for improved performance and safety.
                  </p>
                </div>

                {/* Service Card 5 */}
                <div className="bg-gray-800 rounded-xl shadow-lg p-8 transition-transform transform hover:scale-105">
                  <div className="mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-red-600" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 19h12v2H6zm6-16c-4.41 0-8 3.59-8 8 0 3.87 2.74 7.13 6.44 7.86V17h3v1.86C19.26 14.13 22 10.87 22 7c0-4.41-3.59-8-8-8zm0 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-white">Car AC Service & Repair</h3>
                  <p className="text-gray-400">
                    Complete air conditioning service, repair, and recharging to keep your car cool and comfortable.
                  </p>
                </div>
            </div>
          </div>
        </section>

  {/* Gallery Section */}
  <section id="gallery" className="py-16 sm:py-20 bg-gray-800">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-red-600 mb-12">Our Work</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="relative aspect-video rounded-lg overflow-hidden transition-transform transform hover:scale-105">
                <img
                  src="/Storephoto.jpg"
                  alt="Garage Interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative aspect-video rounded-lg overflow-hidden transition-transform transform hover:scale-105">
                <img
                  src="/exhasut.jpg"
                  alt="Exhaust Repair"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative aspect-video rounded-lg overflow-hidden transition-transform transform hover:scale-105">
                <img
                  src="/repair.jpg"
                  alt="Repair Service"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative aspect-video rounded-lg overflow-hidden transition-transform transform hover:scale-105">
                <img
                  src="/abu.jpg"
                  alt="Happy Customer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 sm:py-20 bg-gray-900" id="contact">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">Contact Us</h2>
            <div className="max-w-xl mx-auto bg-gray-800 rounded-xl shadow-lg p-8">
              <form
                action="https://formspree.io/f/xwkzqgqv"
                method="POST"
                className="space-y-6 text-left"
                autoComplete="off"
              >
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">
                    Name (required)
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your Name"
                    className="mt-1 block w-full px-4 py-3 border-none bg-gray-700 rounded-md shadow-sm focus:ring-red-600 focus:border-red-600 text-white"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
                    Email (required)
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="_replyto"
                    required
                    autoComplete="email"
                    placeholder="you@email.com"
                    className="mt-1 block w-full px-4 py-3 border-none bg-gray-700 rounded-md shadow-sm focus:ring-red-600 focus:border-red-600 text-white"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">
                    Message (required)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell us about your service needs..."
                    className="mt-1 block w-full px-4 py-3 border-none bg-gray-700 rounded-md shadow-sm focus:ring-red-600 focus:border-red-600 text-white"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-colors duration-300 transform hover:scale-105"
                >
                  Submit
                </button>
              </form>
            </div>
            <div className="mt-12 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">Or Contact Us Directly</h3>
              <p className="text-lg text-gray-400">
                <span className="font-bold">Phone:</span> +971 55 1010 341
              </p>
              <p className="text-lg text-gray-400">
                <span className="font-bold">Email:</span> mdullah163@gmail.com
              </p>
              <p className="text-lg text-gray-400 mt-4">
                <span className="font-bold">Location:</span> Umm Ramool Dubai
              </p>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer Section */}
      <footer className="bg-gray-950 py-8 text-center text-gray-500">
  <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} Al Suwaidi International Garage. All Rights Reserved.</p>
        </div>
      </footer>
      {/* WhatsApp Floating Button */}
      {/* Location Floating Button */}
      <a
        href="https://share.google/wKmH7SNDCVMtN8KAY"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 z-50"
        aria-label="View Garage Suwaidi International Location on Google Maps"
      >
        <div className="bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg p-4 flex items-center justify-center transition-colors duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="32" height="32">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
        </div>
      </a>
      <a
        href="https://wa.me/971551010341"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50"
        aria-label="Chat on WhatsApp"
      >
        <div className="bg-green-500 hover:bg-green-600 rounded-full shadow-lg p-4 flex items-center justify-center transition-colors duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="white" width="32" height="32">
            <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.678 1.934 6.684L4 29l7.316-1.934A12.94 12.94 0 0016 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22c-1.98 0-3.91-.579-5.563-1.67l-.397-.25-4.347 1.151 1.162-4.237-.258-.41A9.96 9.96 0 016 15c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.07-7.43c-.276-.138-1.63-.805-1.882-.897-.252-.092-.435-.138-.618.138-.184.276-.71.897-.87 1.083-.161.184-.322.207-.598.069-.276-.138-1.165-.429-2.22-1.366-.82-.731-1.374-1.634-1.535-1.91-.161-.276-.017-.425.121-.563.124-.123.276-.322.414-.483.138-.161.184-.276.276-.46.092-.184.046-.345-.023-.483-.069-.138-.618-1.492-.847-2.043-.223-.537-.45-.464-.618-.472l-.527-.009c-.184 0-.483.069-.737.345-.253.276-.965.945-.965 2.304s.988 2.669 1.126 2.855c.138.184 1.946 2.98 4.721 4.057.661.285 1.176.456 1.578.583.663.211 1.267.181 1.743.11.532-.079 1.63-.666 1.862-1.308.23-.643.23-1.193.161-1.308-.069-.115-.253-.184-.529-.322z"/>
          </svg>
        </div>
      </a>
    </div>
    </>
  );
}

