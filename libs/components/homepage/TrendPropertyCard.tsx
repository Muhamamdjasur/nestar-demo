import { Box, Divider, IconButton, Stack, Typography } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { useRouter } from "next/router";
import { Property } from "@/libs/types/property/property";

interface TrendPropertyCardProps {
  property: Property;
}

const TrendPropertyCard = (props: TrendPropertyCardProps) => {
  const { property } = props;
  const router = useRouter();

  /** HANDLERS **/
  const pushDetailHandler = async (propertyId: string) => {
    await router.push({ pathname: "/property/detail", query: { id: propertyId } });
  };

  return (
    <Stack className="trend-card-box">
      <Box
        component={"div"}
        className={"card-img"}
        style={{ backgroundImage: `url(${property.propertyImages[0]})` }}
        onClick={() => pushDetailHandler(property._id)}
      >
        <div>${property.propertyPrice}</div>
      </Box>
      <Box component={"div"} className={"info"}>
        <strong className={"title"} onClick={() => pushDetailHandler(property._id)}>
          {property.propertyTitle}
        </strong>
        <p className={"desc"}>{property.propertyDesc ?? "no description"}</p>
        <div className={"options"}>
          <div>
            <img src="/img/icons/bed.svg" alt="" />
            <span>{property.propertyBeds} bed</span>
          </div>
          <div>
            <img src="/img/icons/room.svg" alt="" />
            <span>{property.propertyRooms} rooms</span>
          </div>
          <div>
            <img src="/img/icons/expand.svg" alt="" />
            <span>{property.propertySquare} m2</span>
          </div>
        </div>
        <Divider sx={{ mt: "15px", mb: "17px" }} />
        <div className={"bott"}>
          <p>
            {property.propertyRent ? "Rent" : ""} {property.propertyRent && property.propertyBarter && "/"}{" "}
            {property.propertyBarter ? "Barter" : ""}
          </p>
          <div className="view-like-box">
            <IconButton color={"default"}>
              <RemoveRedEyeIcon />
            </IconButton>
            <Typography className="view-cnt">{property.propertyViews}</Typography>
            <IconButton color={"default"}>
              <FavoriteIcon />
            </IconButton>
            <Typography className="view-cnt">{property.propertyLikes}</Typography>
          </div>
        </div>
      </Box>
    </Stack>
  );
};

export default TrendPropertyCard;
