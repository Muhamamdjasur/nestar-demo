import { Box, IconButton, Stack, Typography } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Link from "next/link";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { Member } from "@/libs/types/member/member";

interface AgentCardProps {
  agent: Member;
}

const AgentCard = (props: AgentCardProps) => {
  const { agent } = props;
  const device = useDeviceDetect();
  const imagePath: string = agent?.memberImage ? agent.memberImage : "/img/profile/defaultUser.svg";

  if (device === "mobile") {
    return <div>AGENT CARD</div>;
  } else {
    return (
      <Stack className="agent-general-card">
        <Link
          href={{
            pathname: "/agent/detail",
            query: { agentId: agent?._id },
          }}
        >
          <Box
            component={"div"}
            className={"agent-img"}
            style={{
              backgroundImage: `url(${imagePath})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div>{agent?.memberProperties} properties</div>
          </Box>
        </Link>

        <Stack className={"agent-desc"}>
          <Box component={"div"} className={"agent-info"}>
            <Link
              href={{
                pathname: "/agent/detail",
                query: { agentId: agent?._id },
              }}
            >
              <strong>{agent?.memberFullName ?? agent?.memberNick}</strong>
            </Link>
            <span>Agent</span>
          </Box>
          <Box component={"div"} className={"buttons"}>
            <IconButton color={"default"}>
              <RemoveRedEyeIcon />
            </IconButton>
            <Typography className={"view-cnt"}>{agent?.memberViews}</Typography>
            <IconButton color={"default"}>
              {agent?.meLiked && agent?.meLiked[0]?.myFavorite ? (
                <FavoriteIcon color={"primary"} />
              ) : (
                <FavoriteBorderIcon />
              )}
            </IconButton>
            <Typography className={"view-cnt"}>{agent?.memberLikes}</Typography>
          </Box>
        </Stack>
      </Stack>
    );
  }
};

export default AgentCard;
