import { Stack } from "@mui/material";
import Head from "next/head";
import Footer from "@/libs/components/Footer";
import HeaderFilter from "@/libs/components/homepage/HeaderFilter";
import Top from "@/libs/components/Top";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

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
              <div
                className={"threeJSContainer"}
                style={{ marginTop: "100px", width: "100%", height: "512px" }}
              ></div>
              <Stack className={"container"}>
                <HeaderFilter />
              </Stack>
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
    }
  };
};

export default withLayoutMain;
