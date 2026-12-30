import { Box, Stack } from "@mui/material";
import EastIcon from "@mui/icons-material/East";
import WestIcon from "@mui/icons-material/West";
import { Autoplay, Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TrendPropertyCard from "@/libs/components/homepage/TrendPropertyCard";
import { trendProperties } from "@/libs/data/properties";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { Property } from "@/libs/types/property/property";

const TrendProperties = () => {
  const device = useDeviceDetect();

  if (device === "mobile") {
    return (
      <Stack className={"trend-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <span>Trend Properties</span>
          </Stack>
          <Stack className={"card-box"}>
            {trendProperties.length === 0 ? (
              <Box component={"div"} className={"empty-list"}>
                Trends Empty
              </Box>
            ) : (
              <Swiper
                key={"mobile"}
                className={"trend-property-swiper"}
                slidesPerView={"auto"}
                centeredSlides={true}
                spaceBetween={15}
                modules={[Autoplay]}
              >
                {trendProperties.map((property: Property) => {
                  return (
                    <SwiperSlide key={property._id} className={"trend-property-slide"}>
                      <TrendPropertyCard property={property} />
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            )}
          </Stack>
        </Stack>
      </Stack>
    );
  } else {
    return (
      <Stack className={"trend-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <Box component={"div"} className={"left"}>
              <span>Trend Properties</span>
              <p>Trend is based on likes</p>
            </Box>
            <Box component={"div"} className={"right"}>
              <div className={"pagination-box"}>
                <WestIcon className={"swiper-trend-prev"} />
                <div className={"swiper-trend-pagination"}></div>
                <EastIcon className={"swiper-trend-next"} />
              </div>
            </Box>
          </Stack>
          <Stack className={"card-box"}>
            {trendProperties.length === 0 ? (
              <Box component={"div"} className={"empty-list"}>
                Trends Empty
              </Box>
            ) : (
              <Swiper
                className={"trend-property-swiper"}
                slidesPerView={"auto"}
                spaceBetween={15}
                modules={[Autoplay, Navigation, Pagination]}
                navigation={{
                  nextEl: ".swiper-trend-next",
                  prevEl: ".swiper-trend-prev",
                }}
                pagination={{
                  el: ".swiper-trend-pagination",
                }}
              >
                {trendProperties.map((property: Property) => {
                  return (
                    <SwiperSlide key={property._id} className={"trend-property-slide"}>
                      <TrendPropertyCard property={property} />
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            )}
          </Stack>
        </Stack>
      </Stack>
    );
  }
};

export default TrendProperties;
