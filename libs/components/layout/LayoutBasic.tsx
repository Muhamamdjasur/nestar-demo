import { Stack } from "@mui/material";
import { useTranslation } from "next-i18next";
import Head from "next/head";
import { useRouter } from "next/router";
import { useMemo } from "react";
import Chat from "@/libs/components/Chat";
import Footer from "@/libs/components/Footer";
import Top from "@/libs/components/Top";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const withLayoutBasic = (Component: any) => {
  return (props: any) => {
    const router = useRouter();
    const { t } = useTranslation("common");
    const device = useDeviceDetect();
    const authHeader = router.pathname === "/account/join";

    const memoizedValues = useMemo(() => {
      let title = "",
        desc = "",
        bgImage = "";

      switch (router.pathname) {
        case "/property":
          title = "Property Search";
          desc = "We are glad to see you again!";
          bgImage = "/img/banner/properties.png";
          break;
        case "/agent":
          title = "Agents";
          desc = "Home / For Rent";
          bgImage = "/img/banner/agents.webp";
          break;
        case "/agent/detail":
          title = "Agent Page";
          desc = "Home / For Rent";
          bgImage = "/img/banner/header2.svg";
          break;
        case "/mypage":
          title = "my page";
          desc = "Home / For Rent";
          bgImage = "/img/banner/header1.svg";
          break;
        case "/community":
          title = "Community";
          desc = "Home / For Rent";
          bgImage = "/img/banner/header2.svg";
          break;
        case "/community/detail":
          title = "Community Detail";
          desc = "Home / For Rent";
          bgImage = "/img/banner/header2.svg";
          break;
        case "/cs":
          title = "CS";
          desc = "We are glad to see you again!";
          bgImage = "/img/banner/header2.svg";
          break;
        case "/account/join":
          title = "Login/Signup";
          desc = "Authentication Process";
          bgImage = "/img/banner/header2.svg";
          break;
        case "/member":
          title = "Member Page";
          desc = "Home / For Rent";
          bgImage = "/img/banner/header1.svg";
          break;
        default:
          break;
      }

      return { title, desc, bgImage };
    }, [router.pathname]);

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

            <Stack
              className={`header-basic ${authHeader && "auth"}`}
              style={{
                backgroundImage: `url(${memoizedValues.bgImage})`,
                backgroundSize: "cover",
                boxShadow: "inset 10px 40px 150px 40px rgb(24 22 36)",
              }}
            >
              <Stack className={"container"}>
                <strong>{t(memoizedValues.title)}</strong>
                <span>{t(memoizedValues.desc)}</span>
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

export default withLayoutBasic;
