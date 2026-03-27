import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaRegClock } from "react-icons/fa";

const API_BASE = "http://localhost:5000";

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_BASE}/api/blogs`)
      .then((res) => res.json())
      .then((data) => setBlogs(data));
  }, []);

  return (
    <div className="">
    {/* <h1 className="text-3xl font-bold mb-10 text-center text-[#325160]">
  <span className=" pb-2">
    Blogs
  </span>
  </h1> */}
<header 
  className="relative h-64 md:h-[260px] bg-cover bg-center mb-4" 
  style={{ 
    backgroundImage: `url(${require('../../img/career.png')})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }}
>
  <div className="absolute inset-0 bg-black/25 flex items-center">
    <div className="w-full px-5 py-[60px] text-white">
      <nav className="text-[13px] tracking-[1px] uppercase">Home / Blogs</nav>
      <h1 className="text-4xl md:text-5xl font-bold" style={{ fontSize: '48px', fontWeight: '700' }}>Blogs</h1>
    </div>
  </div>
</header>

      {/* SAME GRID AS ADMIN */}
      <div className="mt-8 ml-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        {blogs.map((blog) => (
          <div
            key={blog._id}
            onClick={() => navigate(`/blogs/${blog._id}`)}
            className="
              w-[344px]
              bg-white
              rounded-2xl
              border
              shadow-sm
              overflow-hidden
              flex
              cursor-pointer
              hover:shadow-md
              transition
            "
            style={{ height: "160px" }}
          >
            {/* IMAGE */}
            <div className="w-[140px] h-full">
              <img
                src={`${API_BASE}${blog.image}`}
                className="w-full h-full object-cover rounded-l-2xl"
                alt={blog.title}
              />
            </div>

            {/* CONTENT */}
            <div className="flex-1 flex flex-col justify">
              <div className="px-4 py-3 flex-1">
                <div className="flex items-center gap-1 text-gray-500 mb-1 mt-4">
                  <FaRegClock className="text-xs" />
                  <span className="text-xs font-medium">
                    {formatDate(blog.createdAt)}
                  </span>
                </div>

                <p className="font-semibold text-sm leading-tight pt-3">
                  {blog.title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}
