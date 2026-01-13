import React, { useEffect, useRef, useState } from "react";
import useSWR from "swr";
import flvjs from "flv.js";
import { Button, IconButton } from "@chakra-ui/react";
import { AiOutlineFullscreen } from "react-icons/ai";
import _ from "lodash";

const BoundingPlayer = ({ item }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [jsonData, setJsonData] = useState({});
  const [identityData, setIdentityData] = useState("");
  const [videoSize, setVideoSize] = useState("small");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [frameRate, setFrameRate] = useState(30);
  // const cdn = 'http://192.168.50.31:9000/'
  const cdn = "https://cdn.d.aiengines.ir/";

  const { data: dataBounding, isLoading: isLoadingBounding } = useSWR(
    item?.frames_labels_url && item?.frames_labels_url
  );
  const { data: dataIdentity, isLoading: isLoadingIdentity } = useSWR(
    item?.idtrack_identity_mapping_url && item?.idtrack_identity_mapping_url
  );

  useEffect(() => {
    if (dataBounding) {
      setFrameRate(_?.last(Object.keys(dataBounding)) / item?.duration);
      setJsonData(dataBounding);
    }
  }, [dataBounding]);
  useEffect(() => {
    setIdentityData(dataIdentity);
  }, [dataIdentity]);

  useEffect(() => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const videoElement = videoRef.current;

    const flvPlayer = flvjs.createPlayer({
      type: "flv",
      url: cdn + item?.media_path,
    });
    flvPlayer.attachMediaElement(videoElement);
    flvPlayer.load();

    let lastFrameTime = 0; // Track the last time the frame was drawn
    let animationFrameId;

    const drawBoundingBoxes = (frameNumber) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const frameData = jsonData[frameNumber];
      if (frameData) {
        frameData.forEach((data) => {
          const { x, y, w, h } = data.body_box;
          const bodyConf =
            data.body_class === "man"
              ? identityData[data?.track_id]?.[0]
                ? identityData[data?.track_id]?.[0] + " " + "مرد"
                : "مرد"
              : data.body_class === "nim-hijab"
              ? identityData[data?.track_id]?.[0]
                ? identityData[data?.track_id]?.[0] + " " + "کم حجاب"
                : "کم حجاب"
              : data.body_class === "no-hijab"
              ? identityData[data?.track_id]?.[0]
                ? identityData[data?.track_id]?.[0] + " " + "بی حجاب"
                : "بی حجاب"
              : "";

          const videoRect = videoElement.getBoundingClientRect();
          const videoElementWidth = videoRect.width;
          const videoElementHeight = videoRect.height;

          const xPos = x * videoElementWidth;
          const yPos = y * videoElementHeight;
          const width = w * videoElementWidth;
          const height = h * videoElementHeight;

          ctx.strokeStyle =
            data.body_class === "man"
              ? "green"
              : data.body_class === "nim-hijab"
              ? "orange"
              : data.body_class === "no-hijab"
              ? "red"
              : "red";
          ctx.lineWidth = 2;
          ctx.strokeRect(xPos - width / 2, yPos - height / 2, width, height);

          const fontSize = 16;
          const text = bodyConf;
          const textWidth = ctx.measureText(text).width;

          const backgroundPadding = 4;
          ctx.fillStyle =
            data.body_class === "man"
              ? "green"
              : data.body_class === "nim-hijab"
              ? "orange"
              : data.body_class === "no-hijab"
              ? "red"
              : "red";
          ctx.fillRect(
            xPos - width / 2,
            yPos - height / 2 + 20 - fontSize - backgroundPadding,
            textWidth + backgroundPadding * 6,
            fontSize + backgroundPadding * 2
          );

          ctx.font = `${fontSize}px Arial`;
          ctx.fillStyle = "white";
          ctx.fillText(
            text,
            xPos -
              width / 2 +
              (data.body_class === "nim-hijab" || data.body_class === "no-hijab"
                ? identityData[data?.track_id]?.[0]
                  ? 120
                  : 30
                : identityData[data?.track_id]?.[0]
                ? 90
                : 30) +
              backgroundPadding,
            yPos - height / 2 + 20 - backgroundPadding
          );
        });
      }
    };

    const onTimeUpdate = () => {
      const currentTime = videoElement.currentTime;

      // Smooth frame update: Only trigger if enough time has passed since the last frame
      const frameNumber = Math.floor(currentTime * frameRate);
      const now = performance.now();
      if (now - lastFrameTime > 1000 / frameRate) {
        // Frame rate threshold for smoothness
        lastFrameTime = now;
        drawBoundingBoxes(frameNumber);
      }

      animationFrameId = requestAnimationFrame(onTimeUpdate); // Request next frame update
    };

    videoElement.ontimeupdate = onTimeUpdate;

    return () => {
      if (flvPlayer) {
        flvPlayer.destroy();
      }
      cancelAnimationFrame(animationFrameId); // Cancel any ongoing animation frames
    };
  }, [jsonData, videoSize, isFullscreen]);

  const toggleVideoSize = () => {
    setVideoSize((prevSize) => (prevSize === "small" ? "large" : "small"));
  };

  const toggleFullscreen = () => {
    const videoContainer = videoRef.current.parentElement;

    if (isFullscreen) {
      document.exitFullscreen();
    } else {
      videoContainer.requestFullscreen();
    }
    setIsFullscreen(!isFullscreen);
  };

  const videoDimensions = isFullscreen
    ? { width: screen.width, height: screen.height }
    : videoSize === "small"
    ? { width: 440, height: 360 }
    : { width: 1280, height: 720 };

  return (
    <div
      style={{
        position: "relative",
        // width: videoDimensions.width,
        // height: videoDimensions.height,
        width: "300px",
        height: "240px",
        marginRight: "25px",
      }}
    >
      <video
        ref={videoRef}
        id="video-player"
        controls
        className="video-controls"
        style={{
          width: "300px",
          height: "240px",
          position: "absolute",
          top: 0,
          left: 0,
        }}
      />
      <canvas
        ref={canvasRef}
        id="canvas"
        width={videoDimensions.width}
        height={videoDimensions.height}
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      />
      {/* <button
        onClick={toggleVideoSize}
        style={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)' }}
      >
        تغییر اندازه ویدئو
      </button> */}
      <IconButton
        variant={"ghost"}
        icon={<AiOutlineFullscreen />}
        colorScheme="blue"
        onClick={toggleFullscreen}
        style={{ position: "absolute", top: 20, right: 20 }}
      />
      {/* {isFullscreen ? 'خروج' : 'تمام صفحه'} */}
      {/* </IconButton> */}
    </div>
  );
};

export default BoundingPlayer;
