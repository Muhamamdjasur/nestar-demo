import { Box, IconButton, Stack, Typography } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Link from "next/link";
import { REACT_APP_API_URL, topPropertyRank } from "@/libs/config";
import { Property } from "@/libs/types/property/property";
import { formatterStr } from "@/libs/utils";

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = (props: PropertyCardProps) => {
  const { property } = props;
  const propertyImage = property?.propertyImages[0];
  // static data uses "/uploads/...", API returns "uploads/..."
  const imagePath: string = propertyImage
    ? propertyImage.startsWith("/")
      ? propertyImage
      : `${REACT_APP_API_URL}/${propertyImage}`
    : "/img/banner/header1.svg";

  return (
    <Stack className="card-config">
      <Stack className="top">
        <Link
          href={{
            pathname: "/property/detail",
            query: { id: property?._id },
          }}
        >
          <img src={imagePath} alt="" />
        </Link>
        {property && property?.propertyRank > topPropertyRank && (
          <Box component={"div"} className={"top-badge"}>
            <img src="/img/icons/electricity.svg" alt="" />
            <Typography>TOP</Typography>
          </Box>
        )}
        <Box component={"div"} className={"price-box"}>
          <Typography>${formatterStr(property?.propertyPrice)}</Typography>
        </Box>
      </Stack>
      <Stack className="bottom">
        <Stack className="name-address">
          <Stack className="name">
            <Link
              href={{
                pathname: "/property/detail",
                query: { id: property?._id },
              }}
            >
              <Typography>{property.propertyTitle}</Typography>
            </Link>
          </Stack>
          <Stack className="address">
            <Typography>
              {property.propertyAddress}, {property.propertyLocation}
            </Typography>
          </Stack>
        </Stack>
        <Stack className="options">
          <Stack className="option">
            <img src="/img/icons/bed.svg" alt="" /> <Typography>{property.propertyBeds} bed</Typography>
          </Stack>
          <Stack className="option">
            <img src="/img/icons/room.svg" alt="" /> <Typography>{property.propertyRooms} room</Typography>
          </Stack>
          <Stack className="option">
            <img src="/img/icons/expand.svg" alt="" /> <Typography>{property.propertySquare} m2</Typography>
          </Stack>
        </Stack>
        <Stack className="divider"></Stack>
        <Stack className="type-buttons">
          <Stack className="type">
            <Typography
              sx={{ fontWeight: 500, fontSize: "13px" }}
              className={property.propertyRent ? "" : "disabled-type"}
            >
              Rent
            </Typography>
            <Typography
              sx={{ fontWeight: 500, fontSize: "13px" }}
              className={property.propertyBarter ? "" : "disabled-type"}
            >
              Barter
            </Typography>
          </Stack>
          <Stack className="buttons">
            <IconButton color={"default"}>
              <RemoveRedEyeIcon />
            </IconButton>
            <Typography className="view-cnt">{property?.propertyViews}</Typography>
            <IconButton color={"default"}>
              <FavoriteBorderIcon />
            </IconButton>
            <Typography className="view-cnt">{property?.propertyLikes}</Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PropertyCard;
