import { AccordionDetails, Box, Stack, Typography } from "@mui/material";
import MuiAccordion, { AccordionProps } from "@mui/material/Accordion";
import MuiAccordionSummary, { AccordionSummaryProps } from "@mui/material/AccordionSummary";
import { styled } from "@mui/material/styles";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { SyntheticEvent, useState } from "react";
import { FaqItem, faqList } from "@/libs/data/faq";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const Accordion = styled((props: AccordionProps) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  "&:not(:last-child)": {
    borderBottom: 0,
  },
  "&:before": {
    display: "none",
  },
}));

const AccordionSummary = styled((props: AccordionSummaryProps) => (
  <MuiAccordionSummary expandIcon={<KeyboardArrowDownRoundedIcon sx={{ fontSize: "1.4rem" }} />} {...props} />
))(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "rgba(255, 255, 255, .05)" : "#fff",
  "& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
    transform: "rotate(180deg)",
  },
  "& .MuiAccordionSummary-content": {
    marginLeft: theme.spacing(1),
  },
}));

const categories = [
  { value: "property", label: "Property" },
  { value: "payment", label: "Payment" },
  { value: "buyers", label: "Foy Buyers" },
  { value: "agents", label: "For Agents" },
  { value: "membership", label: "Membership" },
  { value: "community", label: "Community" },
  { value: "other", label: "Other" },
];

const Faq = () => {
  const device = useDeviceDetect();
  const [category, setCategory] = useState<string>("property");
  const [expanded, setExpanded] = useState<string | false>("panel1");

  /** HANDLERS **/
  const changeCategoryHandler = (category: string) => {
    setCategory(category);
  };

  const handleChange = (panel: string) => (event: SyntheticEvent, newExpanded: boolean) => {
    setExpanded(newExpanded ? panel : false);
  };

  if (device === "mobile") {
    return <div>FAQ MOBILE</div>;
  } else {
    return (
      <Stack className={"faq-content"}>
        <Box className={"categories"} component={"div"}>
          {categories.map(({ value, label }) => (
            <div
              key={value}
              className={category === value ? "active" : ""}
              onClick={() => {
                changeCategoryHandler(value);
              }}
            >
              {label}
            </div>
          ))}
        </Box>
        <Box className={"wrap"} component={"div"}>
          {faqList[category] &&
            faqList[category].map((ele: FaqItem) => (
              <Accordion expanded={expanded === ele?.id} onChange={handleChange(ele?.id)} key={ele?.subject}>
                <AccordionSummary id="panel1d-header" className="question" aria-controls="panel1d-content">
                  <Typography className="badge" variant={"h4"}>
                    Q
                  </Typography>
                  <Typography> {ele?.subject}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Stack className={"answer flex-box"}>
                    <Typography className="badge" variant={"h4"} color={"primary"}>
                      A
                    </Typography>
                    <Typography> {ele?.content}</Typography>
                  </Stack>
                </AccordionDetails>
              </Accordion>
            ))}
        </Box>
      </Stack>
    );
  }
};

export default Faq;
