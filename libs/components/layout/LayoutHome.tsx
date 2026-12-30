import { Stack } from "@mui/material";
import dynamic from "next/dynamic";
import Head from "next/head";
import Chat from "@/libs/components/Chat";
import Footer from "@/libs/components/Footer";
import HeaderFilter from "@/libs/components/homepage/HeaderFilter";
import Top from "@/libs/components/Top";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const threeJSStyle = { marginTop: "100px", width: "100%", height: "512px" };

// three.js is loaded separately and only in the browser
const FiberContainer = dynamic(() => import("@/libs/components/homepage/FiberContainer"), {
  ssr: false,
  loading: () => <div className={"threeJSContainer"} style={threeJSStyle}></div>,
});

const withLayoutMain = (Component: any) => {
  return (props: any) => {
    const device = useDeviceDetect();

    if (device === "mobile") {
      return (
        <>
          <Head>
            <title>Nestar</title>
            <meta name={"title"} content={`Nestar`} />
          </Head>
          <Stack id="mobile-wrap">
            <Stack id={"top"}>
              <Top />
            </Stack>

            <Stack id={"main"}>
              <Component {...props} />
            </Stack>

            <Stack id={"footer"}>
              <Footer />
            </Stack>
          </Stack>
        </>
      );
    } else {
      return (
        <>
          <Head>
            <title>Nestar</title>
            <meta name={"title"} content={`Nestar`} />
          </Head>
          <Stack id="pc-wrap">
            <Stack id={"top"}>
              <Top />
            </Stack>

            <Stack className={"header-main"}>
              <FiberContainer />
              <Stack className={"container"}>
                <HeaderFilter />
              </Stack>
            </Stack>

            <Stack id={"main"}>
              <Component {...props} />
            </Stack>

            <Chat />

            <Stack id={"footer"}>
              <Footer />
            </Stack>
          </Stack>
        </>
      );
    }
  };
};

export default withLayoutMain;
