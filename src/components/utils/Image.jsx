import React, { useState, useRef } from 'react';

const Image = (src) => {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [imageSrc, setImageSrc] = useState(src);
  const imageRef = useRef < HTMLImageElement | null > (null);

  // Handle opening the image in fullscreen
  const handleImageClick = (src) => {
    setImageSrc(src);
    setIsFullScreen(true);
  };

  // Handle closing the fullscreen view
  const handleClose = () => {
    setIsFullScreen(false);
  };

  // Handle rotation of the image
  const handleRotateLeft = () => {
    setRotation(rotation - 90);
  };

  const handleRotateRight = () => {
    setRotation(rotation + 90);
  };

  // Handle zoom in and zoom out via mouse wheel
  const handleWheel = (e) => {
    if (e.deltaY < 0) {
      setZoom(zoom + 0.1); // Zoom in
    } else {
      setZoom(zoom - 0.1); // Zoom out
    }
  };

  // Handle image download
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = 'image.jpg'; // Set your preferred file name and extension
    link.click();
  };

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>Click on an image to view in Full Screen</h1>

      {/* Thumbnail image that opens fullscreen on click */}
      <img
        src={src}
        alt="Click to Zoom"
        style={{ width: 300, margin: 10, cursor: 'pointer' }}
        onClick={() => handleImageClick(src)}
      />

      {/* Fullscreen Image Modal */}
      {isFullScreen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onClick={handleClose}
        >
          <div
            style={{
              position: 'relative',
              maxWidth: '90%',
              maxHeight: '90%',
              display: 'inline-block',
            }}
            onWheel={handleWheel} // Zoom on wheel
          >
            <img
              ref={imageRef}
              src={imageSrc}
              alt="Fullscreen Image"
              style={{
                transform: `rotate(${rotation}deg) scale(${zoom})`,
                transition: 'transform 0.3s ease-in-out',
                maxWidth: '100%',
                maxHeight: '100%',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                zIndex: 10,
              }}
            >
              <button onClick={handleRotateLeft} style={{ marginRight: 10 }}>
                Rotate Left
              </button>
              <button onClick={handleRotateRight} style={{ marginRight: 10 }}>
                Rotate Right
              </button>
              <button onClick={handleDownload}>Download</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Image;
