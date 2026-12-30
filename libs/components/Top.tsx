import { Box, Button, Menu, MenuItem, MenuProps, Stack } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { CaretDown } from "@phosphor-icons/react/dist/csr/CaretDown";
import { useTranslation } from "next-i18next";
import Link from "next/link";
import { useRouter } from "next/router";
import { MouseEvent, useCallback, useEffect, useState } from "react";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const StyledMenu = styled((props: MenuProps) => (
  <Menu
    elevation={0}
    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
    transformOrigin={{ vertical: "top", horizontal: "right" }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    top: "109px",
    borderRadius: 6,
    marginTop: theme.spacing(1),
    minWidth: 160,
    color: theme.palette.mode === "light" ? "rgb(55, 65, 81)" : theme.palette.grey[300],
    boxShadow:
      "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
    "& .MuiMenu-list": {
      padding: "4px 0",
    },
    "& .MuiMenuItem-root": {
      "& .MuiSvgIcon-root": {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5),
      },
      "&:active": {
        backgroundColor: alpha(theme.palette.primary.main, theme.palette.action.selectedOpacity),
      },
    },
  },
}));

const Top = () => {
  const device = useDeviceDetect();
  const { t } = useTranslation("common");
  const router = useRouter();
  const [anchorEl2, setAnchorEl2] = useState<null | HTMLElement>(null);
  const [lang, setLang] = useState<string | null>("en");
  const [colorChange, setColorChange] = useState(false);
  const [bgColor, setBgColor] = useState<boolean>(false);

  /** LIFECYCLES **/
  useEffect(() => {
    if (localStorage.getItem("locale") === null) {
      localStorage.setItem("locale", "en");
      setLang("en");
    } else {
      setLang(localStorage.getItem("locale"));
    }
  }, [router]);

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

  /** HANDLERS **/
  const langClick = (e: MouseEvent<HTMLElement>) => {
    setAnchorEl2(e.currentTarget);
  };

  const langClose = () => {
    setAnchorEl2(null);
  };

  const langChoice = useCallback(
    async (e: MouseEvent<HTMLElement>) => {
      const locale = e.currentTarget.id;
      setLang(locale);
      localStorage.setItem("locale", locale);
      setAnchorEl2(null);
      await router.push(router.asPath, router.asPath, { locale });
    },
    [router],
  );

  if (device === "mobile") {
    return (
      <Stack className={"top"}>
        <Link href={"/"}>
          <div>{t("Home")}</div>
        </Link>
        <Link href={"/property"}>
          <div>{t("Properties")}</div>
        </Link>
        <Link href={"/agent"}>
          <div> {t("Agents")} </div>
        </Link>
        <Link href={"/community?articleCategory=FREE"}>
          <div> {t("Community")} </div>
        </Link>
        <Link href={"/cs"}>
          <div> {t("CS")} </div>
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
                <div>{t("Home")}</div>
              </Link>
              <Link href={"/property"}>
                <div>{t("Properties")}</div>
              </Link>
              <Link href={"/agent"}>
                <div> {t("Agents")} </div>
              </Link>
              <Link href={"/community?articleCategory=FREE"}>
                <div> {t("Community")} </div>
              </Link>
              <Link href={"/cs"}>
                <div> {t("CS")} </div>
              </Link>
            </Box>
            <Box component={"div"} className={"user-box"}>
              <Link href={"/account/join"}>
                <div className={"join-box"}>
                  <AccountCircleOutlinedIcon />
                  <span>
                    {t("Login")} / {t("Register")}
                  </span>
                </div>
              </Link>
              <div className={"lan-box"}>
                <Button
                  disableRipple
                  className="btn-lang"
                  onClick={langClick}
                  endIcon={<CaretDown size={14} color="#616161" weight="fill" />}
                >
                  <Box component={"div"} className={"flag"}>
                    <img src={`/img/flag/lang${lang ?? "en"}.png`} alt={"usaFlag"} />
                  </Box>
                </Button>

                <StyledMenu
                  anchorEl={anchorEl2}
                  open={Boolean(anchorEl2)}
                  onClose={langClose}
                  sx={{ position: "absolute" }}
                >
                  <MenuItem disableRipple onClick={langChoice} id="en">
                    <img className="img-flag" src={"/img/flag/langen.png"} alt={"usaFlag"} />
                    {t("English")}
                  </MenuItem>
                  <MenuItem disableRipple onClick={langChoice} id="kr">
                    <img className="img-flag" src={"/img/flag/langkr.png"} alt={"koreanFlag"} />
                    {t("Korean")}
                  </MenuItem>
                  <MenuItem disableRipple onClick={langChoice} id="ru">
                    <img className="img-flag" src={"/img/flag/langru.png"} alt={"russiaFlag"} />
                    {t("Russian")}
                  </MenuItem>
                </StyledMenu>
              </div>
            </Box>
          </Stack>
        </Stack>
      </Stack>
    );
  }
};

export default Top;
