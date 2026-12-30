import { Box, Stack } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useTranslation } from "next-i18next";
import { PropertyLocation, PropertyType } from "@/libs/enums/property.enum";

const HeaderFilter = () => {
  const { t } = useTranslation("common");
  const propertyLocation = Object.values(PropertyLocation);
  const propertyType = Object.values(PropertyType);

  return (
    <Stack className={"search-box"}>
      <Stack className={"select-box"}>
        <Box component={"div"} className={"box"}>
          <span>{t("Location")} </span>
          <ExpandMoreIcon />
        </Box>
        <Box className={"box"}>
          <span> {t("Property type")} </span>
          <ExpandMoreIcon />
        </Box>
        <Box className={"box"}>
          <span>{t("Rooms")}</span>
          <ExpandMoreIcon />
        </Box>
      </Stack>
      <Stack className={"search-box-other"}>
        <Box className={"advanced-filter"}>
          <img src="/img/icons/tune.svg" alt="" />
          <span>{t("Advanced")}</span>
        </Box>
        <Box className={"search-btn"}>
          <img src="/img/icons/search_white.svg" alt="" />
        </Box>
      </Stack>

      {/*MENU */}
      <div className={"filter-location"}>
        {propertyLocation.map((location: string) => {
          return (
            <div key={location}>
              <img src={`/img/banner/cities/${location}.webp`} alt="" />
              <span>{location}</span>
            </div>
          );
        })}
      </div>

      <div className={"filter-type"}>
        {propertyType.map((type: string) => {
          return (
            <div
              style={{ backgroundImage: `url(/img/banner/types/${type.toLowerCase()}.webp)` }}
              key={type}
            >
              <span>{type}</span>
            </div>
          );
        })}
      </div>

      <div className={"filter-rooms"}>
        {[1, 2, 3, 4, 5].map((room: number) => {
          return (
            <span key={room}>
              {room} room{room > 1 ? "s" : ""}
            </span>
          );
        })}
      </div>
    </Stack>
  );
};

export default HeaderFilter;
