import React, { useState, useEffect } from "react";
import image7 from "../../assets/ChatGPT Image Jun 11, 2025 at 07_19_08 PM.png";
import image8 from "../../assets/IMG_9626.JPG";
import image9 from "../../assets/IMG_9658.JPG";
import image10 from "../../assets/IMG_9668.JPG";
import image11 from "../../assets/Pink organic quote poster.PNG";
import image12 from "../../assets/PHOTO-2024-03-07-18-19-32.jpg";
import image13 from "../../assets/rm274batch2-baifernn-02.jpg";
import img1 from "../../assets/IMG_2153.JPG";
import img2 from "../../assets/IMG_2122.JPG";
import img3 from "../../assets/IMG_2116.jpg";
import image14 from "../../assets/empowerment_18562930.png";
import image15 from "../../assets/trust_18619693.png";
import image16 from "../../assets/working-time_12451592.png";
import image17 from "../../assets/wellness_13073779.png";
import image18 from "../../assets/money-management_12316746.png";
import image19 from "../../assets/woman_4464354.png";

function Content() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalImages = 4; // We have 4 images: image, image1, image2, image3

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
  return (
    <>
      <div>
        <div
          className="flex transition-transform duration-1000 ease-in-out w-full h-[850px]"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          <img
            src={image7}
            alt="Slide 0"
            className="w-full h-full object-cover flex-shrink-0"
          />
          <img
            src={image8}
            alt="Slide 1"
            className="w-full h-full object-cover flex-shrink-0"
          />
          <img
            src={image9}
            alt="Slide 2"
            className="w-full h-full object-cover flex-shrink-0"
          />
          <img
            src={image10}
            alt="Slide 3"
            className="w-full h-full object-cover flex-shrink-0"
          />
          </div>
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

        <div className=" h-180 w-full flex justify-center items-center flex-col">
          <div
            id="ourstory"
            className="bg-pink-200 h-17 w-200 flex justify-center items-center rounded-3xl"
          >
            <div className="font-semibold mr-15   bg-pink-500 text-amber-50 rounded-3xl p-4">
              <a href="#ourstory">Our Story</a>
            </div>
            <div className="font-semibold mr-15 p-4 ">
              <a href="#vision">Vision</a>
            </div>
            <div className="font-semibold mr-15 p-4 ">
              <a href="#mission">Mission</a>
            </div>
            <div className="font-semibold mr-15 p-4 ">
              <a href="#howwework">How we work</a>
            </div>
            <div className="font-semibold p-4">
              <a href="#trustus">Why trust us?</a>
            </div>
          </div>

          <div className="  h-100 w-300 mt-15 backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg">
            <p className="text-center text-xl p-2">
              Smile Foundation was initiated in 2002 when a group of friends
              came together with the intention of giving back to the society.
              They were inspired by the thought and philosophy of Peter Senge,
              the founder of the Society for Organizational Learning who has
              propagated that “sustainability, social equality and the
              environment are now business problems…” and corporate leaders
              can’t expect governments to solve them alone.
              <br />
              <br />
              What triggered these thoughts was the liberalisation of the Indian
              economy in the 1990’s which brought with it immense opportunities.
              Business revived, and India became not just a market, but also an
              investment prospect for the developed world. Disposable incomes
              and early settlements became a living reality for the working
              middle-class. For the first time in India, professionals could
              think beyond making a living, and contribute towards the society.
            </p>
          </div>
        </div>
        <div className="h-150 bg-#FFFFFF flex items-center justify-center  ">
          <div
            className="h-100 w-100 mr-8 rounded-xl bg-cover bg-center  transform hover:scale-105 transition-transform duration-700 shadow-xl"
            style={{ backgroundImage: `url(${image8})` }}
          ></div>

          <div
            className="  h-100 w-100 mr-8 rounded-xl bg-cover bg-center transform hover:scale-105 transition-transform duration-500 shadow-xl"
            style={{ backgroundImage: `url(${image9})` }}
          ></div>

          <div
            className="  h-100 w-100 mr-8 rounded-xl bg-cover bg-center transform hover:scale-105 transition-transform duration-500 shadow-xl"
            style={{ backgroundImage: `url(${image10})` }}
          ></div>
        </div>

        <div
          id="vision"
          className=" h-180 w-full flex justify-center items-center flex-col"
        >
          <div className="bg-pink-200 h-17 w-200 flex justify-center items-center rounded-3xl">
            <div className="font-semibold mr-15  p-4 ">
              <a href="#ourstory">Our Story</a>
            </div>
            <div className="font-semibold mr-15 bg-pink-500 text-amber-50 rounded-3xl p-4">
              <a href="#vision">Vision</a>
            </div>
            <div className="font-semibold mr-15 p-4">
              <a href="#mission">Mission</a>
            </div>
            <div className="font-semibold mr-15 p-4 ">
              <a href="#howwework">How we work</a>
            </div>
            <div className="font-semibold p-4 ">
              <a href="#trustus">Why trust us?</a>
            </div>
          </div>

          <div className=" h-100 w-300 mt-15 flex justify-center items-center">
            <div className="h-80 w-80  mr-15 flex backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg">
              <div
                className="h-13 w-13  bg-cover bg-center mt-20"
                style={{ backgroundImage: `url(${image17})` }}
              ></div>
              <div className="mt-20 p-2">
                <p className="text-xl">
                  To enable Mental Health and
                  <br />
                  Well being
                </p>
              </div>
            </div>

            <div className="h-80 w-80  mr-15 flex backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg">
              <div
                className="h-13 w-13  bg-cover bg-center mt-20"
                style={{ backgroundImage: `url(${image18})` }}
              ></div>
              <div className="mt-20 p-2">
                <p className="text-xl">
                  To provide access to
                  <br />
                  Financial literacy
                  <br />
                  and money management
                </p>
              </div>
            </div>

            <div className="h-80 w-80  flex backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg">
              <div
                className="h-13 w-13  bg-cover bg-center mt-20"
                style={{ backgroundImage: `url(${image19})` }}
              ></div>
              <div className="mt-20 p-2">
                <p className="text-xl">
                  To empower women fraternity
                  <br />
                  for creating
                  <br />
                  sustainable communities
                </p>
              </div>
            </div>
          </div>
        </div>
        <div
          id="mission"
          className="h-180 w-full flex justify-center items-center flex-col"
        >
          <div className="bg-pink-200 h-17 w-200 flex justify-center items-center rounded-3xl">
            <div className="font-semibold mr-15  p-4 ">
              <a href="#ourstory">Our Story</a>
            </div>
            <div className="font-semibold mr-15 p-4">
              <a href="#vision">Vision</a>
            </div>
            <div className="font-semibold mr-15   bg-pink-500 text-amber-50 rounded-3xl p-4">
              <a href="#mission">Mission</a>
            </div>
            <div className="font-semibold mr-15 p-4 ">
              <a href="#howwework">How we work</a>
            </div>
            <div className="font-semibold p-4 ">
              <a href="#trustus">Why trust us?</a>
            </div>
          </div>

          <div className=" h-100 w-350 mt-15 flex backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg">
            <div
              className="h-30 w-70  mt-20 bg-cover bg-center"
              style={{ backgroundImage: `url(${image14})` }}
            ></div>
            <p className=" text-xl p-2 text-left mt-15">
              Smile Foundation was initiated in 2002 when a group of friends
              came together with the intention of giving back to the society.
              They were inspired by the thought and philosophy of Peter Senge,
              the founder of the Society for Organizational Learning who has
              propagated that “sustainability, social equality and the
              environment are now business problems…” and corporate leaders
              can’t expect governments to solve them alone.
              <br />
              <br />
              What triggered these thoughts was the liberalisation of the Indian
              economy in the 1990’s which brought with it immense opportunities.
              Business revived, and India became not just a market, but also an
              investment prospect for the developed world. Disposable incomes
              and early settlements became a living reality for the working
              middle-class. For the first time in India, professionals could
              think beyond making a living, and contribute towards the society.
            </p>
          </div>
        </div>
        <div
          id="howwework"
          className="h-180 w-full flex justify-center items-center flex-col"
        >
          <div className="bg-pink-200 h-17 w-200 flex justify-center items-center rounded-3xl">
            <div className="font-semibold mr-15  p-4 ">
              <a href="#ourstory">Our Story</a>
            </div>
            <div className="font-semibold mr-15 p-4">
              <a href="#vision">Vision</a>
            </div>
            <div className="font-semibold mr-15 p-4">
              <a href="#mission">Mission</a>
            </div>
            <div className="font-semibold mr-15 p-4  bg-pink-500 text-amber-50 rounded-3xl">
              <a href="#howwework">How we work</a>
            </div>
            <div className="font-semibold p-4 ">
              <a href="#trustus">Why trust us?</a>
            </div>
          </div>

          <div className="h-100 w-300 mt-15 flex backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg">
            <p className="text-center text-xl p-2">
              Smile Foundation was initiated in 2002 when a group of friends
              came together with the intention of giving back to the society.
              They were inspired by the thought and philosophy of Peter Senge,
              the founder of the Society for Organizational Learning who has
              propagated that “sustainability, social equality and the
              environment are now business problems…” and corporate leaders
              can’t expect governments to solve them alone.
              <br />
              <br />
              What triggered these thoughts was the liberalisation of the Indian
              economy in the 1990’s which brought with it immense opportunities.
              Business revived, and India became not just a market, but also an
              investment prospect for the developed world. Disposable incomes
              and early settlements became a living reality for the working
              middle-class. For the first time in India, professionals could
              think beyond making a living, and contribute towards the society.
            </p>
            <div
              className="h-25 w-80 bg-cover bg-center mt-60"
              style={{ backgroundImage: `url(${image16})` }}
            ></div>
          </div>
        </div>
        <div
          id="trustus"
          className="h-180 w-full flex justify-center items-center flex-col"
        >
          <div className="bg-pink-200 h-17 w-200 flex justify-center items-center rounded-3xl">
            <div className="font-semibold mr-15  p-4 ">
              <a href="#ourstory">Our Story</a>
            </div>
            <div className="font-semibold mr-15 p-4">
              <a href="#vision">Vision</a>
            </div>
            <div className="font-semibold mr-15   p-4">
              <a href="#mission">Mission</a>
            </div>
            <div className="font-semibold mr-15 p-4 ">
              <a href="#howwework">How we work</a>
            </div>
            <div className="font-semibold p-4 bg-pink-500 text-amber-50 rounded-3xl">
              <a href="#trustus">Why trust us?</a>
            </div>
          </div>

          <div className="h-100 w-310 mt-15 flex backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg">
            <div
              className="h-30 w-75 bg-cover bg-center mt-20"
              style={{ backgroundImage: `url(${image15})` }}
            ></div>
            <p className="text-left text-xl p-3 mt-4">
              Smile Foundation was initiated in 2002 when a group of friends
              came together with the intention of giving back to the society.
              They were inspired by the thought and philosophy of Peter Senge,
              the founder of the Society for Organizational Learning who has
              propagated that “sustainability, social equality and the
              environment are now business problems…” and corporate leaders
              can’t expect governments to solve them alone.
              <br />
              <br />
              What triggered these thoughts was the liberalisation of the Indian
              economy in the 1990’s which brought with it immense opportunities.
              Business revived, and India became not just a market, but also an
              investment prospect for the developed world. Disposable incomes
              and early settlements became a living reality for the working
              middle-class. For the first time in India, professionals could
              think beyond making a living, and contribute towards the society.
            </p>
          </div>
        </div>
        <div className="h-150 w-full  flex justify-center items-center ">
          <div
            className="h-90 w-130  mr-20 cursor-pointer relative group backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg"
            onClick={() => {
              const iframe = document.createElement("iframe");
              iframe.src =
                "https://www.youtube.com/embed/0m2akRUY45Y?autoplay=1";
              iframe.className = "w-full h-full";
              iframe.allow = "autoplay; encrypted-media";
              iframe.allowFullscreen = true;

              const container = document.getElementById("yt-player");
              container.innerHTML = "";
              container.appendChild(iframe);
            }}
            id="yt-player"
          >
            <img
              src="https://img.youtube.com/vi/0m2akRUY45Y/hqdefault.jpg"
              alt="Video Thumbnail"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-red-600 rounded-full w-16 h-16 flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:shadow-lg">
                <div className="w-0 h-0 border-l-[14px] border-t-[10px] border-b-[10px] border-l-white border-t-transparent border-b-transparent ml-1"></div>
              </div>
            </div>
          </div>

          <div
            className="h-90 w-130  mr-20 cursor-pointer relative group backdrop-blur-md bg-white/10 border border-white/30 rounded-xl shadow-lg"
            onClick={() => {
              const iframe = document.createElement("iframe");
              iframe.src =
                "https://www.youtube.com/embed/WM0MMQGD_Pk?autoplay=1";
              iframe.className = "w-full h-full";
              iframe.allow = "autoplay; encrypted-media";
              iframe.allowFullscreen = true;

              const container = document.getElementById("yt-player-2");
              container.innerHTML = "";
              container.appendChild(iframe);
            }}
            id="yt-player-2"
          >
            <img
              src="https://img.youtube.com/vi/WM0MMQGD_Pk/hqdefault.jpg"
              alt="Video Thumbnail"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-red-600 rounded-full w-16 h-16 flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:shadow-lg">
                <div className="w-0 h-0 border-l-[14px] border-t-[10px] border-b-[10px] border-l-white border-t-transparent border-b-transparent ml-1"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Content;
