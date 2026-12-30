import { Box, Button, Stack } from "@mui/material";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { CaretDown } from "@phosphor-icons/react/dist/csr/CaretDown";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const Top = () => {
  const device = useDeviceDetect();
  const router = useRouter();
  const [colorChange, setColorChange] = useState(false);
  const [bgColor, setBgColor] = useState<boolean>(false);

  /** LIFECYCLES **/
  useEffect(() => {
    if (router.pathname === "/property/detail") {
      setBgColor(true);
    }
  }, [router]);

  useEffect(() => {
    const changeNavbarColor = () => {
      setColorChange(window.scrollY >= 50);
    };
    window.addEventListener("scroll", changeNavbarColor);
    return () => window.removeEventListener("scroll", changeNavbarColor);
  }, []);

  if (device === "mobile") {
    return (
      <Stack className={"top"}>
        <Link href={"/"}>
          <div>Home</div>
        </Link>
        <Link href={"/property"}>
          <div>Properties</div>
        </Link>
        <Link href={"/agent"}>
          <div> Agents </div>
        </Link>
        <Link href={"/community?articleCategory=FREE"}>
          <div> Community </div>
        </Link>
        <Link href={"/cs"}>
          <div> CS </div>
        </Link>
      </Stack>
    );
  } else {
    return (
      <Stack className={"navbar"}>
        <Stack className={`navbar-main ${colorChange ? "transparent" : ""} ${bgColor ? "transparent" : ""}`}>
          <Stack className={"container"}>
            <Box component={"div"} className={"logo-box"}>
              <Link href={"/"}>
                <img src="/img/logo/logoWhite.svg" alt="" />
              </Link>
            </Box>
            <Box component={"div"} className={"router-box"}>
              <Link href={"/"}>
                <div>Home</div>
              </Link>
              <Link href={"/property"}>
                <div>Properties</div>
              </Link>
              <Link href={"/agent"}>
                <div> Agents </div>
              </Link>
              <Link href={"/community?articleCategory=FREE"}>
                <div> Community </div>
              </Link>
              <Link href={"/cs"}>
                <div> CS </div>
              </Link>
            </Box>
            <Box component={"div"} className={"user-box"}>
              <Link href={"/account/join"}>
                <div className={"join-box"}>
                  <AccountCircleOutlinedIcon />
                  <span>Login / Register</span>
                </div>
              </Link>
              <div className={"lan-box"}>
                <Button
                  disableRipple
                  className="btn-lang"
                  endIcon={<CaretDown size={14} color="#616161" weight="fill" />}
                >
                  <Box component={"div"} className={"flag"}>
                    <img src={"/img/flag/langen.png"} alt={"usaFlag"} />
                  </Box>
                </Button>
              </div>
            </Box>
          </Stack>
        </Stack>
      </Stack>
    );
  }
};

export default Top;
