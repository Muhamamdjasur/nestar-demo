import { Box, Stack } from "@mui/material";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

interface NoticeItem {
  no: number;
  event?: boolean;
  title: string;
  date: string;
}

const data: NoticeItem[] = [
  {
    no: 1,
    event: true,
    title: "Register to use and get discounts",
    date: "01.03.2024",
  },
  {
    no: 2,
    title: "It's absolutely free to upload and trade properties",
    date: "31.03.2024",
  },
];

const Notice = () => {
  const device = useDeviceDetect();

  if (device === "mobile") {
    return <div>NOTICE MOBILE</div>;
  } else {
    return (
      <Stack className={"notice-content"}>
        <span className={"title"}>Notice</span>
        <Stack className={"main"}>
          <Box component={"div"} className={"top"}>
            <span>number</span>
            <span>title</span>
            <span>date</span>
          </Box>
          <Stack className={"bottom"}>
            {data.map((ele: NoticeItem) => (
              <div className={`notice-card ${ele?.event && "event"}`} key={ele.title}>
                {ele?.event ? <div>event</div> : <span className={"notice-number"}>{ele.no}</span>}
                <span className={"notice-title"}>{ele.title}</span>
                <span className={"notice-date"}>{ele.date}</span>
              </div>
            ))}
          </Stack>
        </Stack>
      </Stack>
    );
  }
};

export default Notice;
