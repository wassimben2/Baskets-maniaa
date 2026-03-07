'use client';
import { useState } from "react";

interface SneakerGalleryProps {
  images: string[];
  name: string;
}

export default function SneakerGallery({ images, name }: SneakerGalleryProps) {
  const [mainImage, setMainImage] = useState(images?.[0] || "");
  if (!images || !images.length) return null;

  return (
    
    (
    
    <div style={{ display: "flex", flexDirection: "column", marginLeft: "10rem", marginTop: "2rem" }}>
  
      <img
        src={mainImage}
        alt={name}
        style={{
          width: "550px",
          height: "600px",
          
        
          borderRadius: "16px",
        
          boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
          transition: "transform 0.3s",
        }}
      />

 
      <div
        style={{
          display: "flex",
          gap: "0.5rem",
          marginTop: "1rem",
        }}
      >
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`${name} ${index + 1}`}
            onClick={() => setMainImage(img)}
            style={{
              width: "80px",
              height: "80px",
              cursor: "pointer",
              borderRadius: "12px",
              border: mainImage === img ? "2px solid #ff7f00" : "1px solid #555",
              boxShadow: mainImage === img ? "0 4px 12px rgba(255,127,0,0.5)" : "0 2px 6px rgba(0,0,0,0.2)",
              transition: "all 0.3s",
            }}
          />
        ))}
      </div >
      
    </div>
  
    ));
}
