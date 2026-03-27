
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5000";

/* --------------------------------------------------
   GALLERY IMAGE CARD
-------------------------------------------------- */
function GalleryImage({ item }) {
  const [isLandscape, setIsLandscape] = useState(true);
  const [imgSrc, setImgSrc] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (item.type === "image") {
      const img = new Image();
      img.src = `${API_BASE}${item.url}`;

      img.onload = () => {
        setImgSrc(img.src);
        setIsLandscape(img.naturalWidth >= img.naturalHeight);
        setLoading(false);
      };

      img.onerror = () => {
        console.error("Image load failed:", item.url);
        setLoading(false);
      };
    } else {
      setLoading(false);
    }
  }, [item.url, item.type]);

  const handleContextMenu = (e) => {
    e.preventDefault();
    toast.info("Image downloading is disabled");
  };

  const handleDragStart = (e) => e.preventDefault();
  const handleMouseDown = (e) => e.button === 0 && e.preventDefault();

  /* ---------- LOADING ---------- */
  if (loading) {
    return (
      <div
        className="rounded-xl border border-gray-300 bg-gray-100 flex items-center justify-center"
        style={{ height: "240px", width: "100%" }}
      >
        <span className="animate-pulse text-gray-400">Loading...</span>
      </div>
    );
  }

  return (
     <div 
      className="rounded-xl overflow-hidden border border-gray-300 shadow bg-white flex items-center justify-center relative group"
      style={{
        height: "240px",
        width: isLandscape ? "100%" : "auto",
        maxWidth: isLandscape ? "100%" : "160px",
        margin: "0 auto",
      }}
      onContextMenu={handleContextMenu}
      onDragStart={handleDragStart}
    >
      <div 
        className="absolute inset-0 z-10 cursor-default"
        onContextMenu={handleContextMenu}
        onDragStart={handleDragStart}
        onMouseDown={handleMouseDown}
        style={{ 
          userSelect: 'none',
          WebkitUserSelect: 'none',
          MozUserSelect: 'none',
          msUserSelect: 'none'
        }}
      />
      
      {item.type === "image" ? (
        <img
          src={imgSrc}
          className={`${isLandscape ? 'w-full h-full object-cover' : 'h-full w-auto'} select-none`}
          alt="Gallery"
          style={{
            pointerEvents: 'none',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            MozUserSelect: 'none',
            msUserSelect: 'none',
            WebkitTouchCallout: 'none'
          }}
          draggable="false"
          loading="lazy"
        />
      ) : (
        <video
          src={`${API_BASE}${item.url}`}
          className="w-full h-full object-contain bg-black select-none"
          controls
          controlsList="nodownload noremoteplayback"
          disablePictureInPicture

          onLoadedMetadata={(e) => {
  const width = e.target.videoWidth;
  const height = e.target.videoHeight;
  setIsLandscape(width >= height);
}}

          onContextMenu={handleContextMenu}
          style={{
            pointerEvents: 'auto',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            MozUserSelect: 'none',
            msUserSelect: 'none'
          }}
        />
      )}
      
      <div 
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center bg-black/20 z-20 pointer-events-none"
        style={{
          background: 'linear-gradient(45deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)'
        }}
      >
        <div className="text-white/80 text-sm font-semibold bg-black/30 px-3 py-1 rounded">
          Spangles Webx
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------
   MAIN GALLERY PAGE
-------------------------------------------------- */

/* --------------------------------------------------
   MAIN GALLERY PAGE (WITH SHOW MORE)
-------------------------------------------------- */
export default function Gallery() {
  const [galleries, setGalleries] = useState([]);
  const [loading, setLoading] = useState(true);

  // store which gallery is expanded
  const [expanded, setExpanded] = useState({});

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/gallery`);
      const data = await res.json();
      setGalleries(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load gallery");
    } finally {
      setLoading(false);
    }
  };

  const toggleShow = (id) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-gray-400">
        Loading gallery...
      </div>
    );
  }

  return (
    <div className="bg-gray-50 ">
    <header 
        className="relative h-64 md:h-[260px] bg-cover bg-center mb-4" 
        style={{ 
          backgroundImage: `url(${require('../../img/career.png')})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/25 flex items-center">
          <div className="max-w-[1180px] mx-auto px-5 py-[60px] text-white w-full">
            <nav className="text-[13px] tracking-[1px] uppercase">Home / Gallery</nav>
            <h1 className="text-4xl md:text-5xl font-bold" style={{ fontSize: '48px', fontWeight: '700' }}>Gallery</h1>
          </div>
        </div>
      </header>
      <div className="max-w-8xl mx-2">
        {galleries.map((gallery) => {
          const items = gallery.items || [];
          const isExpanded = expanded[gallery._id];

          // 👇 show only 8 initially
          const visibleItems = isExpanded ? items : items.slice(0, 8);

          return (
            <div
              key={gallery._id}
              className="bg-white rounded-3xl p-10 shadow-sm mb-16 "
            >
           
{gallery.title && (
  <div className="mb-8 bg-[#325160] rounded-xl">
    <h2 className="text-white text-lg font-semibold tracking-wide px-4 py-3 ">
      {gallery.title.toUpperCase()}
    </h2>
  </div>
)}


              {/* GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                {visibleItems.map((item, index) => (
                  <GalleryImage key={index} item={item} />
                ))}
              </div>

              {/* SHOW MORE BUTTON */}
              {items.length > 8 && (
                <div className="text-center mt-8">
                  <button
  onClick={() => toggleShow(gallery._id)}
  className="
    flex items-center gap-1
    whitespace-nowrap
    border border-[#325160]
    px-4 py-2
    rounded-lg
    font-semibold
    text-[#325160]
    hover:bg-[#325160]
    hover:text-white
    transition-colors
    text-sm
    mx-auto
  "
>
  {isExpanded
    ? "Show Less "
    : `Show More (${items.length - 8}) `}
</button>

                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
