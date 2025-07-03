import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/Authcontext";
import { useBlog } from "../../Context/Blogcontext";

function Content() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { blogs } = useBlog();

  function handleAddBlogclick() {
    if (!user) {
      // Not logged in
      navigate("/login", { state: { from: "/add-blog" } });
    } else {
      // If logged in
      navigate("/add-blog");
    }
  }
  const staticBlogs = [
    {
      title: "Empowering change through small act of Kindness",
      content:
        "Ever wondered what it's like to work on the front lines of change? At [NGO Name], our days are filled with dedication, challenges, and unwavering commitment to our mission. Today, we're sharing a glimpse into a typical day focused on [specific challenge – e.g., providing clean water to a remote village]. Our team, including [mention key members and their roles], braved [describe a specific challenge – e.g., rough terrain, language barriers] to [describe the action – e.g., repair a well, educate the community about sanitation]. This is just one example of how we strive to make a difference, every single day. Learn more about our daily operations and how you can support our efforts [link to donation page]",
    },
  ];
  const allBlogs = [...staticBlogs, ...blogs];

  return (
    <>
      <div className="bg-#FFFFFF  p-4 min-h-screen mt-20">
        {/*<div>
          <button
            className="border border-pink-500 rounded-2xl px-4 py-2 mb-6 hover:bg-pink-400 hover:text-amber-50 bg-#FFFFFF text-pink-500"
            onClick={handleAddBlogclick}
          >
            Add your Blog
          </button>
        </div>*/}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-20">
          {allBlogs.length === 0 ? (
            <p className="text-shadow-neutral-600 p-4 col-span-full text-center">
              No blogs available. Add your first blog!
            </p>
          ) : (
            allBlogs.map((blog, index) => (
              <div
                key={index}
                className=" p-4  text-black h-[450px] overflow-y-auto bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-lg w-[500px]"
              >
                <div className="text-center mb-2">
                  <h1 className="font-extrabold text-2xl text-black">
                    {blog.title}
                  </h1>
                </div>
                <div className="bg-[#ee6f57]/70 p-3 text-[#FFFFFF] mt-5 rounded-b-xl">
                  <p>{blog.content}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default Content;
