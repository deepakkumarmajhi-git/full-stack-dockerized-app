// import { useState, useEffect } from 'react';
// import { motion } from 'motion/react';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
// import { ImageWithFallback } from './figma/ImageWithFallback';
// import { X } from 'lucide-react';

// export function Gallery() {
//   const [galleryData, setGalleryData] = useState<{ current: string[]; previous: string[] }>({
//     current: [],
//     previous: [],
//   });
//   const [selectedImage, setSelectedImage] = useState<string | null>(null);
// useEffect(() => {
//   const fetchGallery = async () => {
//     console.log("🕐 Fetching gallery from backend...");
//     try {
//       const res = await fetch("http://localhost:5000/api/gallery");
//       const data = await res.json();
//       console.log("✅ Gallery data received:", data);

//       const currentYear = new Date().getFullYear();
//       const images = Array.isArray(data) ? data : [...(data.current || []), ...(data.previous || [])];

//       const current = images
//         .filter((img: any) => img.year === currentYear)
//         .map((img: any) => img.imageUrl || img.imageurl || img.url);

//       const previous = images
//         .filter((img: any) => img.year !== currentYear)
//         .map((img: any) => img.imageUrl || img.imageurl || img.url);

//       setGalleryData({ current, previous });
//     } catch (error) {
//       console.error("❌ Error fetching gallery:", error);
//     }
//   };

//   fetchGallery();
// }, []);


//   return (
//     <section id="gallery" className="py-20 bg-gradient-to-b from-purple-100 to-pink-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl sm:text-5xl text-purple-900 mb-4">Gallery</h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             Relive the magical moments from our celebrations
//           </p>
//         </motion.div>

//         <Tabs defaultValue="current" className="w-full">
//           <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
//             <TabsTrigger value="current">Current Year ({new Date().getFullYear()})</TabsTrigger>
//             <TabsTrigger value="previous">Previous Years</TabsTrigger>
//           </TabsList>

//           <TabsContent value="current">
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 0.5 }}
//               className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
//             >
//               {galleryData.current.length > 0 ? (
//                 galleryData.current.map((image, index) => (
//                   <motion.div
//                     key={index}
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     whileInView={{ opacity: 1, scale: 1 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.5, delay: index * 0.1 }}
//                     className="relative aspect-square rounded-xl overflow-hidden shadow-lg cursor-pointer group"
//                     onClick={() => setSelectedImage(image)}
//                   >
//                     <ImageWithFallback
//                       src={image}
//                       alt={`Gallery image ${index + 1}`}
//                       className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//                   </motion.div>
//                 ))
//               ) : (
//                 <p className="text-center text-gray-600">No images found for this year.</p>
//               )}
//             </motion.div>
//           </TabsContent>

//           <TabsContent value="previous">
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 0.5 }}
//               className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
//             >
//               {galleryData.previous.length > 0 ? (
//                 galleryData.previous.map((image, index) => (
//                   <motion.div
//                     key={index}
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     whileInView={{ opacity: 1, scale: 1 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.5, delay: index * 0.1 }}
//                     className="relative aspect-square rounded-xl overflow-hidden shadow-lg cursor-pointer group"
//                     onClick={() => setSelectedImage(image)}
//                   >
//                     <ImageWithFallback
//                       src={image}
//                       alt={`Gallery image ${index + 1}`}
//                       className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//                   </motion.div>
//                 ))
//               ) : (
//                 <p className="text-center text-gray-600">No images found for previous years.</p>
//               )}
//             </motion.div>
//           </TabsContent>
//         </Tabs>

//         {/* Image Modal */}
//         {selectedImage && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4"
//             onClick={() => setSelectedImage(null)}
//           >
//             <button
//               className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
//               onClick={() => setSelectedImage(null)}
//             >
//               <X className="h-8 w-8" />
//             </button>
//             <img
//               src={selectedImage}
//               alt="Selected gallery image"
//               className="max-w-full max-h-full object-contain"
//             />
//           </motion.div>
//         )}
//       </div>
//     </section>
//   );
// }



// import { useState, useEffect } from 'react';
// import { motion } from 'motion/react';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
// import { ImageWithFallback } from './figma/ImageWithFallback';
// import { X } from 'lucide-react';

// export function Gallery() {
//   const [galleryData, setGalleryData] = useState<{ current: string[]; previous: string[] }>({
//     current: [],
//     previous: [],
//   });
//   const [selectedImage, setSelectedImage] = useState<string | null>(null);
//   const [showMoreCurrent, setShowMoreCurrent] = useState(false);
//   const [showMorePrevious, setShowMorePrevious] = useState(false);

//   useEffect(() => {
//     const fetchGallery = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/gallery");
//         const data = await res.json();

//         const currentYear = new Date().getFullYear();
//         const images = Array.isArray(data) ? data : [...(data.current || []), ...(data.previous || [])];

//         const current = images
//           .filter((img: any) => img.year === currentYear)
//           .map((img: any) => img.imageUrl || img.imageurl || img.url);

//         const previous = images
//           .filter((img: any) => img.year !== currentYear)
//           .map((img: any) => img.imageUrl || img.imageurl || img.url);

//         setGalleryData({ current, previous });
//       } catch (error) {
//         console.error("❌ Error fetching gallery:", error);
//       }
//     };

//     fetchGallery();
//   }, []);

//   const renderImages = (images: string[], showMore: boolean, setShowMore: any) => {
//     const visibleImages = showMore ? images : images.slice(0, 3);

//     return (
//       <>
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.5 }}
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
//         >
//           {visibleImages.length > 0 ? (
//             visibleImages.map((image, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//                 className="relative aspect-square rounded-xl overflow-hidden shadow-lg cursor-pointer group"
//                 onClick={() => setSelectedImage(image)}
//               >
//                 <ImageWithFallback
//                   src={image}
//                   alt={`Gallery image ${index + 1}`}
//                   className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//               </motion.div>
//             ))
//           ) : (
//             <p className="text-center text-gray-600">No images found.</p>
//           )}
//         </motion.div>

//         {images.length > 3 && (
//           <div className="text-center mt-8">
//             <button
//               onClick={() => setShowMore(!showMore)}
//               className="px-6 py-2 bg-purple-600 text-white rounded-full shadow hover:bg-purple-700 transition"
//             >
//               {showMore ? 'Show Less' : 'Show More'}
//             </button>
//           </div>
//         )}
//       </>
//     );
//   };

//   return (
//     <section id="gallery" className="py-20 bg-gradient-to-b from-purple-100 to-pink-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl sm:text-5xl text-purple-900 mb-4">Gallery</h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             Relive the magical moments from our celebrations
//           </p>
//         </motion.div>

//         <Tabs defaultValue="current" className="w-full">
//           <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
//             <TabsTrigger value="current">Current Year ({new Date().getFullYear()})</TabsTrigger>
//             <TabsTrigger value="previous">Previous Years</TabsTrigger>
//           </TabsList>

//           <TabsContent value="current">
//             {renderImages(galleryData.current, showMoreCurrent, setShowMoreCurrent)}
//           </TabsContent>

//           <TabsContent value="previous">
//             {renderImages(galleryData.previous, showMorePrevious, setShowMorePrevious)}
//           </TabsContent>
//         </Tabs>

//         {/* Image Modal */}
//         {selectedImage && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4"
//             onClick={() => setSelectedImage(null)}
//           >
//             <button
//               className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
//               onClick={() => setSelectedImage(null)}
//             >
//               <X className="h-8 w-8" />
//             </button>
//             <img
//               src={selectedImage}
//               alt="Selected gallery image"
//               className="max-w-full max-h-full object-contain"
//             />
//           </motion.div>
//         )}
//       </div>
//     </section>
//   );
// }


import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { X } from 'lucide-react';

export function Gallery() {
  const [galleryData, setGalleryData] = useState<{ current: string[]; previous: string[] }>({
    current: [],
    previous: [],
  });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showMoreCurrent, setShowMoreCurrent] = useState(false);
  const [showMorePrevious, setShowMorePrevious] = useState(false);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/gallery");
        const data = await res.json();

        const currentYear = new Date().getFullYear();
        const images = Array.isArray(data) ? data : [...(data.current || []), ...(data.previous || [])];

        const current = images
          .filter((img: any) => img.year === currentYear)
          .map((img: any) => img.imageUrl || img.imageurl || img.url);

        const previous = images
          .filter((img: any) => img.year !== currentYear)
          .map((img: any) => img.imageUrl || img.imageurl || img.url);

        setGalleryData({ current, previous });
      } catch (error) {
        console.error("❌ Error fetching gallery:", error);
      }
    };

    fetchGallery();
  }, []);

  const renderImages = (images: string[], showMore: boolean, setShowMore: any) => {
    const visibleImages = showMore ? images : images.slice(0, 3);

    return (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleImages.length > 0 ? (
            visibleImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative aspect-square rounded-xl overflow-hidden shadow-lg cursor-pointer group"
                onClick={() => setSelectedImage(image)}
              >
                <ImageWithFallback
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))
          ) : (
            <p className="text-center text-gray-600">No images found.</p>
          )}
        </motion.div>

        {images.length > 3 && (
          <div className="gallery-showmore-container">
            <button
              onClick={() => setShowMore(!showMore)}
              className="gallery-showmore-button"
            >
              {showMore ? 'Show Less' : 'Show More'}
            </button>
          </div>
        )}
      </>
    );
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-purple-100 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl text-purple-900 mb-4">Gallery</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Relive the magical moments from our celebrations
          </p>
        </motion.div>

        <Tabs defaultValue="current" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
            <TabsTrigger value="current">Current Year ({new Date().getFullYear()})</TabsTrigger>
            <TabsTrigger value="previous">Previous Years</TabsTrigger>
          </TabsList>

          <TabsContent value="current">
            {renderImages(galleryData.current, showMoreCurrent, setShowMoreCurrent)}
          </TabsContent>

          <TabsContent value="previous">
            {renderImages(galleryData.previous, showMorePrevious, setShowMorePrevious)}
          </TabsContent>
        </Tabs>

        {/* Image Modal */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-8 w-8" />
            </button>
            <img
              src={selectedImage}
              alt="Selected gallery image"
              className="max-w-full max-h-full object-contain"
            />
          </motion.div>
        )}
      </div>
    </section>
  );
}

/* 🌍 GLOBAL CSS (add this directly below in your global stylesheet or keep here for now) */
const style = document.createElement("style");
style.innerHTML = `
.gallery-showmore-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 2rem;
}

.gallery-showmore-button {
  background: linear-gradient(to right, #9333ea, #ec4899);
  color: white;
  padding: 0.6rem 1.8rem;
  border-radius: 9999px;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 0 4px 14px rgba(147, 51, 234, 0.3);
  cursor: pointer;
}

.gallery-showmore-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(147, 51, 234, 0.4);
}
`;
document.head.appendChild(style);
