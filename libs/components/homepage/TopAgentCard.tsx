import { Stack } from "@mui/material";
import { Member } from "@/libs/types/member/member";

interface TopAgentCardProps {
  agent: Member;
}

const TopAgentCard = (props: TopAgentCardProps) => {
  const { agent } = props;
  const agentImage = agent?.memberImage ? agent.memberImage : "/img/profile/defaultUser.svg";

  return (
    <Stack className="top-agent-card">
      <img src={agentImage} alt="" />

      <strong>{agent?.memberNick}</strong>
      <span>{agent?.memberType}</span>
    </Stack>
  );
};

export default TopAgentCard;
