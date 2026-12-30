import { Canvas, GroupProps, useThree } from "@react-three/fiber";
import { Image } from "@react-three/drei/core/Image";
import { Preload } from "@react-three/drei/core/Preload";
import { Suspense } from "react";
import { Scroll, ScrollControls } from "@/libs/components/homepage/InfiniteScroll";

type PageProps = GroupProps & { m?: number; urls: string[] };

const Page = ({ m = 0.4, urls, ...props }: PageProps) => {
  const { width } = useThree((state) => state.viewport);
  const w = width < 10 ? 1.5 / 3 : 1 / 3;

  return (
    <group {...props}>
      <Image position={[-width * w, 0, -1]} scale={[width * w - m * 2, 5]} url={urls[0]} />
      <Image position={[0, 0, 0]} scale={[width * w - m * 2, 5]} url={urls[1]} />
      <Image position={[width * w, 0, 1]} scale={[width * w - m * 2, 5]} url={urls[2]} />
    </group>
  );
};

const Pages = () => {
  const { width } = useThree((state) => state.viewport);

  return (
    <>
      <Page position={[0 * width, 0, 0]} urls={["/img/fiber/img7.jpg", "/img/fiber/img8.jpg", "/img/fiber/img1.jpg"]} />
      <Page position={[1 * width, 0, 0]} urls={["/img/fiber/img4.jpg", "/img/fiber/img5.jpg", "/img/fiber/img6.jpg"]} />
      <Page position={[2 * width, 0, 0]} urls={["/img/fiber/img2.jpg", "/img/fiber/img3.jpg", "/img/fiber/img4.jpg"]} />
      <Page position={[3 * width, 0, 0]} urls={["/img/fiber/img7.jpg", "/img/fiber/img8.jpg", "/img/fiber/img1.jpg"]} />
      <Page position={[4 * width, 0, 0]} urls={["/img/fiber/img4.jpg", "/img/fiber/img5.jpg", "/img/fiber/img6.jpg"]} />
    </>
  );
};

const FiberContainer = () => {
  return (
    <div className={"threeJSContainer"} style={{ marginTop: "100px", width: "100%", height: "512px" }}>
      <Canvas frameloop={"demand"} gl={{ antialias: false }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <ScrollControls damping={4} pages={4} distance={1}>
            <Scroll>
              <Pages />
            </Scroll>
          </ScrollControls>
          <Preload />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default FiberContainer;
