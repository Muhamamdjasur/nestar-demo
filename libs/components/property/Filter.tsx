import {
  Button,
  Checkbox,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";
import RefreshIcon from "@mui/icons-material/Refresh";
import { useState } from "react";
import { propertySquare } from "@/libs/config";
import { PropertyLocation, PropertyType } from "@/libs/enums/property.enum";

const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: "200px",
    },
  },
};

const Filter = () => {
  const propertyLocation = Object.values(PropertyLocation);
  const propertyType = Object.values(PropertyType);
  const [searchText, setSearchText] = useState<string>("");
  const [showMore, setShowMore] = useState<boolean>(false);

  return (
    <Stack className={"filter-main"}>
      <Stack className={"find-your-home"} mb={"40px"}>
        <Typography className={"title-main"}>Find Your Home</Typography>
        <Stack className={"input-box"}>
          <OutlinedInput
            value={searchText}
            type={"text"}
            className={"search-input"}
            placeholder={"What are you looking for?"}
            onChange={(e) => setSearchText(e.target.value)}
            endAdornment={<CancelRoundedIcon onClick={() => setSearchText("")} />}
          />
          <img src={"/img/icons/search_icon.png"} alt={""} />
          <Tooltip title="Reset">
            <IconButton onClick={() => setSearchText("")}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <p className={"title"} style={{ textShadow: "0px 3px 4px #b9b9b9" }}>
          Location
        </p>
        <Stack
          className={"property-location"}
          style={{ height: showMore ? "253px" : "115px" }}
          onMouseEnter={() => setShowMore(true)}
          onMouseLeave={() => setShowMore(false)}
        >
          {propertyLocation.map((location: string) => {
            return (
              <Stack className={"input-box"} key={location}>
                <Checkbox
                  id={location}
                  className="property-checkbox"
                  color="default"
                  size="small"
                  value={location}
                />
                <label htmlFor={location} style={{ cursor: "pointer" }}>
                  <Typography className="property-type">{location}</Typography>
                </label>
              </Stack>
            );
          })}
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Property Type</Typography>
        {propertyType.map((type: string) => (
          <Stack className={"input-box"} key={type}>
            <Checkbox
              id={type}
              className="property-checkbox"
              color="default"
              size="small"
              value={type}
            />
            <label style={{ cursor: "pointer" }}>
              <Typography className="property_type">{type}</Typography>
            </label>
          </Stack>
        ))}
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Rooms</Typography>
        <Stack className="button-group">
          <Button
            sx={{
              borderRadius: "12px 0 0 12px",
              border: "2px solid #181A20",
            }}
          >
            Any
          </Button>
          <Button
            sx={{
              borderRadius: 0,
              border: "1px solid #b9b9b9",
              borderLeft: "none",
            }}
          >
            1
          </Button>
          <Button
            sx={{
              borderRadius: 0,
              border: "1px solid #b9b9b9",
              borderLeft: "none",
            }}
          >
            2
          </Button>
          <Button
            sx={{
              borderRadius: 0,
              border: "1px solid #b9b9b9",
              borderLeft: "none",
            }}
          >
            3
          </Button>
          <Button
            sx={{
              borderRadius: 0,
              border: "1px solid #b9b9b9",
              borderLeft: "none",
              borderRight: "none",
            }}
          >
            4
          </Button>
          <Button
            sx={{
              borderRadius: "0 12px 12px 0",
              border: "1px solid #b9b9b9",
            }}
          >
            5+
          </Button>
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Bedrooms</Typography>
        <Stack className="button-group">
          <Button
            sx={{
              borderRadius: "12px 0 0 12px",
              border: "2px solid #181A20",
            }}
          >
            Any
          </Button>
          <Button
            sx={{
              borderRadius: 0,
              border: "1px solid #b9b9b9",
              borderLeft: "none",
            }}
          >
            1
          </Button>
          <Button
            sx={{
              borderRadius: 0,
              border: "1px solid #b9b9b9",
              borderLeft: "none",
            }}
          >
            2
          </Button>
          <Button
            sx={{
              borderRadius: 0,
              border: "1px solid #b9b9b9",
              borderLeft: "none",
            }}
          >
            3
          </Button>
          <Button
            sx={{
              borderRadius: 0,
              border: "1px solid #b9b9b9",
              borderLeft: "none",
            }}
          >
            4
          </Button>
          <Button
            sx={{
              borderRadius: "0 12px 12px 0",
              border: "1px solid #b9b9b9",
              borderLeft: "none",
            }}
          >
            5+
          </Button>
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Options</Typography>
        <Stack className={"input-box"}>
          <Checkbox
            id={"Barter"}
            className="property-checkbox"
            color="default"
            size="small"
            value={"propertyBarter"}
          />
          <label htmlFor={"Barter"} style={{ cursor: "pointer" }}>
            <Typography className="propert-type">Barter</Typography>
          </label>
        </Stack>
        <Stack className={"input-box"}>
          <Checkbox
            id={"Rent"}
            className="property-checkbox"
            color="default"
            size="small"
            value={"propertyRent"}
          />
          <label htmlFor={"Rent"} style={{ cursor: "pointer" }}>
            <Typography className="propert-type">Rent</Typography>
          </label>
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Square meter</Typography>
        <Stack className="square-year-input">
          <FormControl>
            <InputLabel id="demo-simple-select-label">Min</InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              defaultValue={0}
              label="Min"
              MenuProps={MenuProps}
            >
              {propertySquare.map((square: number) => (
                <MenuItem value={square} key={square}>
                  {square}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <div className="central-divider"></div>
          <FormControl>
            <InputLabel id="demo-simple-select-label">Max</InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              defaultValue={500}
              label="Max"
              MenuProps={MenuProps}
            >
              {propertySquare.map((square: number) => (
                <MenuItem value={square} key={square}>
                  {square}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Stack>
      <Stack className={"find-your-home"}>
        <Typography className={"title"}>Price Range</Typography>
        <Stack className="square-year-input">
          <input type="number" placeholder="$ min" min={0} defaultValue={0} />
          <div className="central-divider"></div>
          <input type="number" placeholder="$ max" defaultValue={2000000} />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Filter;
