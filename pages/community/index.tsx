import { Button, Pagination, Stack, Tab, Typography } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { NextPage } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useRouter } from "next/router";
import { ChangeEvent, SyntheticEvent, useEffect, useState } from "react";
import CommunityCard from "@/libs/components/community/CommunityCard";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { communityBoards } from "@/libs/data/community";
import { BoardArticleCategory } from "@/libs/enums/board-article.enum";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { BoardArticle } from "@/libs/types/board-article/board-article";

export const getStaticProps = async ({ locale }: any) => ({
  props: {
    ...(await serverSideTranslations(locale, ["common"])),
  },
});

interface BoardArticlesInquiry {
  page: number;
  limit: number;
  search: { articleCategory: BoardArticleCategory };
}

const initialInput: BoardArticlesInquiry = {
  page: 1,
  limit: 6,
  search: { articleCategory: BoardArticleCategory.FREE },
};

const boardTabs = [
  { value: BoardArticleCategory.FREE, label: "Free Board" },
  { value: BoardArticleCategory.RECOMMEND, label: "Recommendation" },
  { value: BoardArticleCategory.NEWS, label: "News" },
  { value: BoardArticleCategory.HUMOR, label: "Humor" },
];

const Community: NextPage = () => {
  const device = useDeviceDetect();
  const router = useRouter();
  const [searchCommunity, setSearchCommunity] = useState<BoardArticlesInquiry>(initialInput);
  const articleCategory = searchCommunity.search.articleCategory;

  // static data, will be replaced by the getBoardArticles query
  const totalCount: number = communityBoards[articleCategory].total;
  const boardArticles: BoardArticle[] = communityBoards[articleCategory].pages[searchCommunity.page - 1] ?? [];

  /** LIFECYCLES **/
  useEffect(() => {
    const category = router.query.articleCategory as BoardArticleCategory;
    if (category && communityBoards[category]) {
      setSearchCommunity({ ...initialInput, search: { articleCategory: category } });
    }
  }, [router.query.articleCategory]);

  /** HANDLERS **/
  const tabChangeHandler = async (e: SyntheticEvent, value: BoardArticleCategory) => {
    setSearchCommunity({ ...searchCommunity, page: 1, search: { articleCategory: value } });
    await router.push({ pathname: "/community", query: { articleCategory: value } }, router.pathname, {
      shallow: true,
    });
  };

  const paginationHandler = (e: ChangeEvent<unknown>, value: number) => {
    setSearchCommunity({ ...searchCommunity, page: value });
  };

  if (device === "mobile") {
    return <h1>COMMUNITY PAGE MOBILE</h1>;
  } else {
    return (
      <div id="community-list-page">
        <div className="container">
          <TabContext value={articleCategory}>
            <Stack className="main-box">
              <Stack className="left-config">
                <Stack className={"image-info"}>
                  <img src={"/img/logo/logoText.svg"} />
                  <Stack className={"community-name"}>
                    <Typography className={"name"}>Nestar Community</Typography>
                  </Stack>
                </Stack>

                <TabList
                  orientation="vertical"
                  aria-label="lab API tabs example"
                  TabIndicatorProps={{
                    style: { display: "none" },
                  }}
                  onChange={tabChangeHandler}
                >
                  {boardTabs.map(({ value, label }) => (
                    <Tab
                      key={value}
                      value={value}
                      label={label}
                      className={`tab-button ${articleCategory === value ? "active" : ""}`}
                    />
                  ))}
                </TabList>
              </Stack>
              <Stack className="right-config">
                <Stack className="panel-config">
                  <Stack className="title-box">
                    <Stack className="left">
                      <Typography className="title">{articleCategory} BOARD</Typography>
                      <Typography className="sub-title">
                        Express your opinions freely here without content restrictions
                      </Typography>
                    </Stack>
                    <Button
                      onClick={() =>
                        router.push({
                          pathname: "/mypage",
                          query: { category: "writeArticle" },
                        })
                      }
                      className="right"
                    >
                      Write
                    </Button>
                  </Stack>

                  {boardTabs.map(({ value }) => (
                    <TabPanel value={value} key={value}>
                      <Stack className="list-box">
                        {totalCount ? (
                          boardArticles.map((boardArticle: BoardArticle) => {
                            return <CommunityCard boardArticle={boardArticle} key={boardArticle?._id} />;
                          })
                        ) : (
                          <Stack className={"no-data"}>
                            <img src="/img/icons/icoAlert.svg" alt="" />
                            <p>No Article found!</p>
                          </Stack>
                        )}
                      </Stack>
                    </TabPanel>
                  ))}
                </Stack>
              </Stack>
            </Stack>
          </TabContext>

          {totalCount > 0 && (
            <Stack className="pagination-config">
              <Stack className="pagination-box">
                <Pagination
                  count={Math.ceil(totalCount / searchCommunity.limit)}
                  page={searchCommunity.page}
                  shape="circular"
                  color="primary"
                  onChange={paginationHandler}
                />
              </Stack>
              <Stack className="total-result">
                <Typography>
                  Total {totalCount} article{totalCount > 1 ? "s" : ""} available
                </Typography>
              </Stack>
            </Stack>
          )}
        </div>
      </div>
    );
  }
};

export default withLayoutBasic(Community);
