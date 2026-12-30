import { Box, Stack } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import { Autoplay, Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TopAgentCard from "@/libs/components/homepage/TopAgentCard";
import { topAgents } from "@/libs/data/agents";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { Member } from "@/libs/types/member/member";

const TopAgents = () => {
  const device = useDeviceDetect();

  if (device === "mobile") {
    return (
      <Stack className={"top-agents"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <span>Top Agents</span>
          </Stack>
          <Stack className={"wrapper"}>
            <Swiper
              className={"top-agents-swiper"}
              slidesPerView={"auto"}
              centeredSlides={true}
              spaceBetween={29}
              modules={[Autoplay]}
            >
              {topAgents.map((agent: Member) => {
                return (
                  <SwiperSlide key={agent._id} className={"top-agents-slide"}>
                    <TopAgentCard agent={agent} />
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
      <Stack className={"top-agents"}>
        <Stack className={"container"}>
          <Stack className={"info-box"}>
            <Box component={"div"} className={"left"}>
              <span>Top Agents</span>
              <p>Our Top Agents always ready to serve you</p>
            </Box>
            <Box component={"div"} className={"right"}>
              <div className={"more-box"}>
                <span>See All Agents</span>
                <img src="/img/icons/rightup.svg" alt="" />
              </div>
            </Box>
          </Stack>
          <Stack className={"wrapper"}>
            <Box component={"div"} className={"switch-btn swiper-agents-prev"}>
              <ArrowBackIosNewIcon />
            </Box>
            <Box component={"div"} className={"card-wrapper"}>
              <Swiper
                className={"top-agents-swiper"}
                slidesPerView={"auto"}
                spaceBetween={29}
                modules={[Autoplay, Navigation, Pagination]}
                navigation={{
                  nextEl: ".swiper-agents-next",
                  prevEl: ".swiper-agents-prev",
                }}
              >
                {topAgents.map((agent: Member) => {
                  return (
                    <SwiperSlide className={"top-agents-slide"} key={agent?._id}>
                      <TopAgentCard agent={agent} />
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </Box>
            <Box component={"div"} className={"switch-btn swiper-agents-next"}>
              <ArrowBackIosNewIcon />
            </Box>
          </Stack>
        </Stack>
      </Stack>
    );
  }
};

export default TopAgents;
