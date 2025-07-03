import React from "react";
import image from "../../assets/WhatsApp Image 2025-06-10 at 21.42.52.jpeg";
import image1 from "../../assets/IMG_1686.JPG";
import image2 from "../../assets/IMG_1676.JPG";
import image3 from "../../assets/IMG_1668.JPG";
import image4 from "../../assets/IMG_2103.JPG";
import image5 from "../../assets/IMG_2104.JPG";
import image6 from "../../assets/IMG_2120.JPG";
import { useNavigate } from "react-router-dom";
import image7 from "../../assets/HRF-Logo.png";
import image8 from "../../assets/finance_18566476.png";
import image9 from "../../assets/woman_4464354.png";
import image10 from "../../assets/unity_1165774.png";
import { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./collaboration.css";

function Herosection() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalImages = 4; // We have 4 images: image, image1, image2, image3
  const collab = [
    {
      img: image7,
      name: "Company1",
    },
    {
      img: image7,
      name: "Company2",
    },
    {
      img: image7,
      name: "Company3",
    },
    {
      img: image7,
      name: "Company4",
    },
    {
      img: image7,
      name: "Company5",
    },
    {
      img: image7,
      name: "Company6",
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, []);
  {
    /* slider settings*/
  }
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 768, // For smaller screens
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <>
      {/* Hero Slider Section */}
      <div className="relative w-full h-[850px] overflow-hidden">
        {/* Slide container */}
        <div
          className="flex transition-transform duration-1000 ease-in-out w-full h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          <img
            src={image}
            alt="Slide 0"
            className="w-full h-full object-cover flex-shrink-0"
          />
          <img
            src={image1}
            alt="Slide 1"
            className="w-full h-full object-cover flex-shrink-0"
          />
          <img
            src={image2}
            alt="Slide 2"
            className="w-full h-full object-cover flex-shrink-0"
          />
          <img
            src={image3}
            alt="Slide 3"
            className="w-full h-full object-cover flex-shrink-0"
          />
        </div>

        {/* Join Us button */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <a
            href="mailto:your-org@example.com?subject=Joining%20HRF&body=Hi%20Team%2C%0AI%20would%20like%20to%20join%20your%20organization."
            className="px-6 py-2 bg-pink-400 text-white font-semibold rounded hover:bg-pink-700 transition duration-300 pointer-events-auto"
          >
            Join Us
          </a>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={handlePrev}
          className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black/30 text-white text-3xl px-3 py-1 rounded-full hover:bg-black/60 z-20 transition-colors duration-300"
          aria-label="Previous image"
        >
          ‹
        </button>
        <button
          onClick={handleNext}
          className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black/30 text-white text-3xl px-3 py-1 rounded-full hover:bg-black/60 z-20 transition-colors duration-300"
          aria-label="Next image"
        >
          ›
        </button>
      </div>

      {/* About Section */}
      <div className="flex flex-col lg:flex-row gap-8 px-4 lg:px-20 py-12">
        <div className="flex-1 backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg p-6">
          <p className="text-lg text-center leading-relaxed">
            Established in 2002, Smile Foundation is an Indian development
            organization, impacting the lives of over 20 lakh children and their
            families every year. We have more than 400 projects on education,
            healthcare, livelihood, and women empowerment in over 2,000 remote
            villages and urban slums across 27 states of India. Smile Foundation
            works as a catalyst in the cycle of change, complementing and
            supplementing government efforts to achieve the Sustainable
            Development Goals. We sensitize and partner with like-minded
            institutions and individuals to implement high-impact programmes
            that enable access, enhance quality and help bring long term
            behavioural change at the grassroots.
          </p>

          <div className="flex justify-center items-center mt-8">
            <button
              onClick={() => navigate("/about")}
              className="text-pink-600 border border-pink-600 px-6 py-3 rounded-2xl hover:bg-pink-600 hover:text-white transition-colors duration-300"
            >
              More about us
            </button>
          </div>
        </div>

        <div className="flex-1 lg:max-w-md">
          <div
            className="h-96 w-full bg-cover bg-center backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg"
            style={{ backgroundImage: `url(${image7})` }}
          />
        </div>
      </div>

      {/* Values Section */}
      <div className="py-16 text-center">
        <div className="mb-12">
          <p className="text-2xl text-gray-600 mb-2">Our Values</p>
          <p className="text-4xl font-bold">We are what we believe in!</p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 px-4 max-w-6xl mx-auto">
          <div className="h-80 w-72 flex flex-col justify-center items-center backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg p-6">
            <div
              className="h-24 w-24 bg-cover bg-center mb-6"
              style={{ backgroundImage: `url(${image8})` }}
            />
            <p className="text-xl font-semibold">Financial Literacy</p>
          </div>

          <div className="h-80 w-72 flex flex-col justify-center items-center backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg p-6">
            <div
              className="h-24 w-24 bg-cover bg-center mb-6"
              style={{ backgroundImage: `url(${image9})` }}
            />
            <p className="text-xl font-semibold">Women Empowerment</p>
          </div>

          <div className="h-80 w-72 flex flex-col justify-center items-center backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg p-6">
            <div
              className="h-24 w-24 bg-cover bg-center mb-6"
              style={{ backgroundImage: `url(${image10})` }}
            />
            <p className="text-xl font-semibold">Teamwork</p>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div className="py-16 px-4 lg:px-10">
        <div className="mb-12">
          <p className="text-xl text-gray-600 mb-2">What we do</p>
          <p className="text-4xl font-bold">Our Projects</p>
        </div>

        <div className="flex flex-col lg:flex-row justify-center items-stretch gap-6 max-w-7xl mx-auto">
          <div className="flex-1 max-w-sm backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg overflow-hidden">
            <div className="p-6">
              <p className="text-xl font-bold mb-4">Project Name 1</p>
              <p className="text-gray-700 leading-relaxed">
                We believe that people are skilled enough to 'earn' money, but
                are not skilled enough when it comes to putting it to the best
                use. In a world run by finances, we at HRF believe that it is
                everyone's right to be financially literate.
              </p>
            </div>

            <div className="h-48 bg-gray-200 m-4 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">Project Image Placeholder</p>
            </div>
          </div>

          <div className="flex-1 max-w-sm backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg overflow-hidden">
            <div className="p-6">
              <p className="text-xl font-bold mb-4">Project Name 2</p>
              <p className="text-gray-700 leading-relaxed">
                We believe that people are skilled enough to 'earn' money, but
                are not skilled enough when it comes to putting it to the best
                use. In a world run by finances, we at HRF believe that it is
                everyone's right to be financially literate.
              </p>
            </div>

            <div className="h-48 bg-gray-200 m-4 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">Project Image Placeholder</p>
            </div>
          </div>

          <div className="flex-1 max-w-sm backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg overflow-hidden">
            <div className="p-6">
              <p className="text-xl font-bold mb-4">Project Name 3</p>
              <p className="text-gray-700 leading-relaxed">
                We believe that people are skilled enough to 'earn' money, but
                are not skilled enough when it comes to putting it to the best
                use. In a world run by finances, we at HRF believe that it is
                everyone's right to be financially literate.
              </p>
            </div>

            <div className="h-48 bg-gray-200 m-4 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">Project Image Placeholder</p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[600px] w-full   mb-5 px-6 py-4 bg-white mt-25">
        <h1 className="font-semibold text-4xl mb-6 text-center">
          Collaborations
        </h1>

        <div className="h-[450px] w-full  px-4 py-6">
          <Slider {...settings}>
            {collab.map((data) => (
              <div key={data.name} className="px-3">
                <div className="h-[320px] w-[300px] rounded-lg border border-white/40 shadow-lg backdrop-blur-md bg-white/20 mx-auto">
                  {/* Image container */}
                  <div className="h-[200px] w-full overflow-hidden rounded-t-lg border-b border-white/30">
                    <img
                      src={data.img}
                      alt={data.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  {/* Name section */}
                  <div className="h-[120px] flex items-center justify-center px-2 border-t border-white/30">
                    <p className="text-base font-semibold text-center text-black">
                      {data.name}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </>
  );
}

export default Herosection;
