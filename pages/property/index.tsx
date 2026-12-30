import { useQuery } from "@apollo/client";
import { Box, Button, Menu, MenuItem, Pagination, Stack, Typography } from "@mui/material";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { NextPage } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { MouseEvent, useEffect, useState } from "react";
import { GET_PROPERTIES } from "@/apollo/user/query";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import Filter from "@/libs/components/property/Filter";
import PropertyCard from "@/libs/components/property/PropertyCard";
import { propertyList, propertyTotal } from "@/libs/data/properties";
import { Direction } from "@/libs/enums/common.enum";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { Properties, Property } from "@/libs/types/property/property";
import { PropertiesInquiry } from "@/libs/types/property/property.input";

export const getStaticProps = async ({ locale }: any) => ({
  props: {
    ...(await serverSideTranslations(locale, ["common"])),
  },
});

const initialInput: PropertiesInquiry = {
  page: 1,
  limit: 9,
  sort: "createdAt",
  direction: Direction.DESC,
  search: {},
};

const PropertyList: NextPage = () => {
  const device = useDeviceDetect();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [sortingOpen, setSortingOpen] = useState(false);
  const [filterSortName, setFilterSortName] = useState("New");

  /** APOLLO REQUESTS **/
  const { data } = useQuery<{ getProperties: Properties }, { input: PropertiesInquiry }>(GET_PROPERTIES, {
    fetchPolicy: "network-only",
    variables: { input: initialInput },
  });
  const properties: Property[] = data?.getProperties?.list ?? propertyList;
  const total: number = data ? data.getProperties?.metaCounter?.[0]?.total ?? 0 : propertyTotal;

  /** LIFECYCLES **/
  useEffect(() => {
    if (data) console.log("getProperties:", data.getProperties);
  }, [data]);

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
      case "new":
        setFilterSortName("New");
        break;
      case "lowest":
        setFilterSortName("Lowest Price");
        break;
      case "highest":
        setFilterSortName("Highest Price");
        break;
    }
    setSortingOpen(false);
    setAnchorEl(null);
  };

  if (device === "mobile") {
    return <h1>PROPERTIES MOBILE</h1>;
  } else {
    return (
      <div id="property-list-page" style={{ position: "relative" }}>
        <div className="container">
          <Box component={"div"} className={"right"}>
            <span>Sort by</span>
            <div>
              <Button onClick={sortingClickHandler} endIcon={<KeyboardArrowDownRoundedIcon />}>
                {filterSortName}
              </Button>
              <Menu
                anchorEl={anchorEl}
                open={sortingOpen}
                onClose={sortingCloseHandler}
                sx={{ paddingTop: "5px" }}
              >
                <MenuItem
                  onClick={sortingHandler}
                  id={"new"}
                  disableRipple
                  sx={{ boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px" }}
                >
                  New
                </MenuItem>
                <MenuItem
                  onClick={sortingHandler}
                  id={"lowest"}
                  disableRipple
                  sx={{ boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px" }}
                >
                  Lowest Price
                </MenuItem>
                <MenuItem
                  onClick={sortingHandler}
                  id={"highest"}
                  disableRipple
                  sx={{ boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px" }}
                >
                  Highest Price
                </MenuItem>
              </Menu>
            </div>
          </Box>
          <Stack className={"property-page"}>
            <Stack className={"filter-config"}>
              <Filter />
            </Stack>
            <Stack className="main-config" mb={"76px"}>
              <Stack className={"list-config"}>
                {properties?.length === 0 ? (
                  <div className={"no-data"}>
                    <img src="/img/icons/icoAlert.svg" alt="" />
                    <p>No Properties found!</p>
                  </div>
                ) : (
                  properties.map((property: Property) => {
                    return <PropertyCard property={property} key={property?._id} />;
                  })
                )}
              </Stack>
              <Stack className="pagination-config">
                {properties.length !== 0 && (
                  <Stack className="pagination-box">
                    <Pagination page={1} count={Math.ceil(total / initialInput.limit)} shape="circular" color="primary" />
                  </Stack>
                )}
                {properties.length !== 0 && (
                  <Stack className="total-result">
                    <Typography>
                      Total {total} propert{total > 1 ? "ies" : "y"} available
                    </Typography>
                  </Stack>
                )}
              </Stack>
            </Stack>
          </Stack>
        </div>
      </div>
    );
  }
};

export default withLayoutBasic(PropertyList);
