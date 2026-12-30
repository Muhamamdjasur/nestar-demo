import { Box } from "@mui/material";
import Link from "next/link";
import { BoardArticle } from "@/libs/types/board-article/board-article";

interface CommunityCardProps {
  vertical: boolean;
  article: BoardArticle;
  index: number;
}

const formatDate = (date: Date): string => {
  const [year, month, day] = date.toISOString().slice(0, 10).split("-");
  return `${day}.${month}.${year.slice(2)}`;
};

const CommunityCard = (props: CommunityCardProps) => {
  const { vertical, article, index } = props;
  const articleImage = article?.articleImage ? article.articleImage : "/img/event.svg";

  if (vertical) {
    return (
      <Link href={`/community/detail?articleCategory=${article?.articleCategory}&id=${article?._id}`}>
        <Box component={"div"} className={"vertical-card"}>
          <div className={"community-img"} style={{ backgroundImage: `url(${articleImage})` }}>
            <div>{index + 1}</div>
          </div>
          <strong>{article?.articleTitle}</strong>
          <span>Free Board</span>
        </Box>
      </Link>
    );
  } else {
    return (
      <Link href={`/community/detail?articleCategory=${article?.articleCategory}&id=${article?._id}`}>
        <Box component={"div"} className="horizontal-card">
          <img src={articleImage} alt="" />
          <div>
            <strong>{article.articleTitle}</strong>
            <span>
              <time dateTime={article.createdAt.toISOString()}>{formatDate(article.createdAt)}</time>
            </span>
          </div>
        </Box>
      </Link>
    );
  }
};

export default CommunityCard;
