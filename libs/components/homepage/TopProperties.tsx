import { Box, Stack } from "@mui/material";
import EastIcon from "@mui/icons-material/East";
import WestIcon from "@mui/icons-material/West";
import { Autoplay, Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TopPropertyCard from "@/libs/components/homepage/TopPropertyCard";
import { topProperties } from "@/libs/data/properties";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { Property } from "@/libs/types/property/property";

const TopProperties = () => {
  const device = useDeviceDetect();

  if (device === "mobile") {
    return (
      <Stack className={"top-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <span>Top properties</span>
          </Stack>
          <Stack className={"card-box"}>
            <Swiper
              className={"top-property-swiper"}
              slidesPerView={"auto"}
              centeredSlides={true}
              spaceBetween={15}
              modules={[Autoplay]}
            >
              {topProperties.map((property: Property) => {
                return (
                  <SwiperSlide key={property._id} className={"top-property-slide"}>
                    <TopPropertyCard property={property} />
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </Stack>
        </Stack>
      </Stack>
    );
  } else {
    return (
      <Stack className={"top-properties"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <Box component={"div"} className={"left"}>
              <span>Top properties</span>
              <p>Check out our Top Properties</p>
            </Box>
            <Box component={"div"} className={"right"}>
              <div className={"pagination-box"}>
                <WestIcon className={"swiper-top-prev"} />
                <div className={"swiper-top-pagination"}></div>
                <EastIcon className={"swiper-top-next"} />
              </div>
            </Box>
          </Stack>
          <Stack className={"card-box"}>
            <Swiper
              className={"top-property-swiper"}
              slidesPerView={"auto"}
              spaceBetween={15}
              modules={[Autoplay, Navigation, Pagination]}
              navigation={{
                nextEl: ".swiper-top-next",
                prevEl: ".swiper-top-prev",
              }}
              pagination={{
                el: ".swiper-top-pagination",
              }}
            >
              {topProperties.map((property: Property) => {
                return (
                  <SwiperSlide key={property._id} className={"top-property-slide"}>
                    <TopPropertyCard property={property} />
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </Stack>
        </Stack>
      </Stack>
    );
  }
};

export default TopProperties;
