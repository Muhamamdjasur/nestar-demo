import { Stack, Typography } from "@mui/material";
import Link from "next/link";
import CommunityCard from "@/libs/components/homepage/CommunityCard";
import { freeArticles, newsArticles } from "@/libs/data/articles";
import { BoardArticle } from "@/libs/types/board-article/board-article";

const CommunityBoards = () => {
  return (
    <Stack className={"community-board"}>
      <Stack className={"container"}>
        <Stack>
          <Typography variant={"h1"}>COMMUNITY BOARD HIGHLIGHTS</Typography>
        </Stack>
        <Stack className="community-main">
          <Stack className={"community-left"}>
            <Stack className={"content-top"}>
              <Link href={"/community?articleCategory=NEWS"}>
                <span>News</span>
              </Link>
              <img src="/img/icons/arrowBig.svg" alt="" />
            </Stack>
            <Stack className={"card-wrap"}>
              {newsArticles.map((article: BoardArticle, index: number) => {
                return <CommunityCard vertical={true} article={article} index={index} key={article?._id} />;
              })}
            </Stack>
          </Stack>
          <Stack className={"community-right"}>
            <Stack className={"content-top"}>
              <Link href={"/community?articleCategory=FREE"}>
                <span>Free</span>
              </Link>
              <img src="/img/icons/arrowBig.svg" alt="" />
            </Stack>
            <Stack className={"card-wrap vertical"}>
              {freeArticles.map((article: BoardArticle, index: number) => {
                return <CommunityCard vertical={false} article={article} index={index} key={article?._id} />;
              })}
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default CommunityBoards;
