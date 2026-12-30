import { Box, Button, Menu, MenuItem, Pagination, Stack } from "@mui/material";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { NextPage } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { ChangeEvent, KeyboardEvent, MouseEvent, useMemo, useState } from "react";
import AgentCard from "@/libs/components/agent/AgentCard";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { agentList } from "@/libs/data/agents";
import { Direction } from "@/libs/enums/common.enum";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { Member } from "@/libs/types/member/member";

export const getStaticProps = async ({ locale }: any) => ({
  props: {
    ...(await serverSideTranslations(locale, ["common"])),
  },
});

interface AgentsInquiry {
  page: number;
  limit: number;
  sort: "createdAt" | "memberLikes" | "memberViews";
  direction: Direction;
  search: { text?: string };
}

const initialInput: AgentsInquiry = {
  page: 1,
  limit: 10,
  sort: "createdAt",
  direction: Direction.DESC,
  search: {},
};

const AgentList: NextPage = () => {
  const device = useDeviceDetect();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [sortingOpen, setSortingOpen] = useState(false);
  const [filterSortName, setFilterSortName] = useState("Recent");
  const [searchFilter, setSearchFilter] = useState<AgentsInquiry>(initialInput);
  const [searchText, setSearchText] = useState<string>("");

  // static data, will be replaced by the getAgents query
  const filteredAgents: Member[] = useMemo(() => {
    const { sort, direction, search } = searchFilter;
    const text = search.text?.toLowerCase() ?? "";
    return agentList
      .filter((agent) => agent.memberNick.toLowerCase().includes(text))
      .sort((a, b) => (Number(a[sort]) - Number(b[sort])) * (direction === Direction.ASC ? 1 : -1));
  }, [searchFilter]);
  const total: number = filteredAgents.length;
  const agents: Member[] = filteredAgents.slice(
    (searchFilter.page - 1) * searchFilter.limit,
    searchFilter.page * searchFilter.limit,
  );

  /** HANDLERS **/
  const sortingClickHandler = (e: MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
    setSortingOpen(true);
  };

  const sortingCloseHandler = () => {
    setSortingOpen(false);
    setAnchorEl(null);
  };

  const sortingHandler = (e: MouseEvent<HTMLLIElement>) => {
    switch (e.currentTarget.id) {
      case "recent":
        setSearchFilter({ ...searchFilter, sort: "createdAt", direction: Direction.DESC });
        setFilterSortName("Recent");
        break;
      case "old":
        setSearchFilter({ ...searchFilter, sort: "createdAt", direction: Direction.ASC });
        setFilterSortName("Oldest order");
        break;
      case "likes":
        setSearchFilter({ ...searchFilter, sort: "memberLikes", direction: Direction.DESC });
        setFilterSortName("Likes");
        break;
      case "views":
        setSearchFilter({ ...searchFilter, sort: "memberViews", direction: Direction.DESC });
        setFilterSortName("Views");
        break;
    }
    setSortingOpen(false);
    setAnchorEl(null);
  };

  const paginationChangeHandler = (event: ChangeEvent<unknown>, value: number) => {
    setSearchFilter({ ...searchFilter, page: value });
  };

  if (device === "mobile") {
    return <h1>AGENTS PAGE MOBILE</h1>;
  } else {
    return (
      <Stack className={"agent-list-page"}>
        <Stack className={"container"}>
          <Stack className={"filter"}>
            <Box component={"div"} className={"left"}>
              <input
                type="text"
                placeholder={"Search for an agent"}
                value={searchText}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchText(e.target.value)}
                onKeyDown={(event: KeyboardEvent) => {
                  if (event.key === "Enter") {
                    setSearchFilter({ ...searchFilter, page: 1, search: { ...searchFilter.search, text: searchText } });
                  }
                }}
              />
            </Box>
            <Box component={"div"} className={"right"}>
              <span>Sort by</span>
              <div>
                <Button onClick={sortingClickHandler} endIcon={<KeyboardArrowDownRoundedIcon />}>
                  {filterSortName}
                </Button>
                <Menu anchorEl={anchorEl} open={sortingOpen} onClose={sortingCloseHandler} sx={{ paddingTop: "5px" }}>
                  <MenuItem onClick={sortingHandler} id={"recent"} disableRipple>
                    Recent
                  </MenuItem>
                  <MenuItem onClick={sortingHandler} id={"old"} disableRipple>
                    Oldest
                  </MenuItem>
                  <MenuItem onClick={sortingHandler} id={"likes"} disableRipple>
                    Likes
                  </MenuItem>
                  <MenuItem onClick={sortingHandler} id={"views"} disableRipple>
                    Views
                  </MenuItem>
                </Menu>
              </div>
            </Box>
          </Stack>
          <Stack className={"card-wrap"}>
            {agents?.length === 0 ? (
              <div className={"no-data"}>
                <img src="/img/icons/icoAlert.svg" alt="" />
                <p>No Agents found!</p>
              </div>
            ) : (
              agents.map((agent: Member) => {
                return <AgentCard agent={agent} key={agent._id} />;
              })
            )}
          </Stack>
          <Stack className={"pagination"}>
            <Stack className="pagination-box">
              {agents.length !== 0 && Math.ceil(total / searchFilter.limit) > 1 && (
                <Stack className="pagination-box">
                  <Pagination
                    page={searchFilter.page}
                    count={Math.ceil(total / searchFilter.limit)}
                    onChange={paginationChangeHandler}
                    shape="circular"
                    color="primary"
                  />
                </Stack>
              )}
            </Stack>

            {agents.length !== 0 && (
              <span>
                Total {total} agent{total > 1 ? "s" : ""} available
              </span>
            )}
          </Stack>
        </Stack>
      </Stack>
    );
  }
};

export default withLayoutBasic(AgentList);
