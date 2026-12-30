import { IconButton, Stack, Typography } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { useRouter } from "next/router";
import { MouseEvent } from "react";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { BoardArticle } from "@/libs/types/board-article/board-article";

interface CommunityCardProps {
  boardArticle: BoardArticle;
  size?: "normal" | "small";
}

const CommunityCard = (props: CommunityCardProps) => {
  const { boardArticle, size = "normal" } = props;
  const device = useDeviceDetect();
  const router = useRouter();
  const createdAt = new Date(boardArticle?.createdAt);
  const imagePath: string = boardArticle?.articleImage
    ? boardArticle.articleImage
    : "/img/community/communityImg.png";

  /** HANDLERS **/
  const chooseArticleHandler = (e: MouseEvent, boardArticle: BoardArticle) => {
    router.push(
      {
        pathname: "/community/detail",
        query: { articleCategory: boardArticle?.articleCategory, id: boardArticle?._id },
      },
      undefined,
      { shallow: true },
    );
  };

  if (device === "mobile") {
    return <div>COMMUNITY CARD MOBILE</div>;
  } else {
    return (
      <Stack
        sx={{ width: size === "small" ? "285px" : "317px" }}
        className="community-general-card-config"
        onClick={(e: MouseEvent) => chooseArticleHandler(e, boardArticle)}
      >
        <Stack className="image-box">
          <img src={imagePath} alt="" className="card-img" />
        </Stack>
        <Stack className="desc-box" sx={{ marginTop: "-20px" }}>
          <Stack>
            <Typography className="desc">{boardArticle?.memberData?.memberNick}</Typography>
            <Typography className="title">{boardArticle?.articleTitle}</Typography>
          </Stack>
          <Stack className={"buttons"}>
            <IconButton color={"default"}>
              <RemoveRedEyeIcon />
            </IconButton>
            <Typography className="view-cnt">{boardArticle?.articleViews}</Typography>
            <IconButton color={"default"} onClick={(e: MouseEvent) => e.stopPropagation()}>
              {boardArticle?.meLiked && boardArticle?.meLiked[0]?.myFavorite ? (
                <FavoriteIcon color={"primary"} />
              ) : (
                <FavoriteBorderIcon />
              )}
            </IconButton>
            <Typography className="view-cnt">{boardArticle?.articleLikes}</Typography>
          </Stack>
        </Stack>
        <Stack className="date-box">
          <time className="month" dateTime={createdAt.toISOString()}>
            {createdAt.toLocaleString("en-US", { month: "long", timeZone: "UTC" })}
          </time>
          <Typography className="day">
            <time dateTime={createdAt.toISOString()}>{createdAt.toISOString().slice(8, 10)}</time>
          </Typography>
        </Stack>
      </Stack>
    );
  }
};

export default CommunityCard;
