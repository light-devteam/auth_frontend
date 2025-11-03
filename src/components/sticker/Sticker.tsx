import { useRef, useState } from "react";
import Lottie from "lottie-react";
import type { LottieRefCurrentProps } from "lottie-react";
import { Skeleton } from "antd";


interface StickerProps {
  sticker: object;
}


function Sticker({ sticker }: StickerProps) {
  const stickerRef = useRef<LottieRefCurrentProps>(null);
  const [ isStickerLoading, setIsStickerLoading ] = useState(true);
  return (
    <>
      {isStickerLoading && ( 
        <Skeleton.Image
          active
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 12,
            position: "absolute",
            top: 0,
            left: 0,
          }}
        />
      )}
      <Lottie
        animationData={sticker}
        loop={false}
        lottieRef={stickerRef}
        onClick={() => {
          stickerRef.current?.goToAndPlay(0, true);
        }}
        onDOMLoaded={() => setIsStickerLoading(false)}
        style={{
          display: isStickerLoading ? "none" : "block",
          width: "100%",
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
        }}
      />
    </>
  )
}


export default Sticker;
