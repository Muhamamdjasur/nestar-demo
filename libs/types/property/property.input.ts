import { Direction } from "@/libs/enums/common.enum";
import { PropertyLocation, PropertyType } from "@/libs/enums/property.enum";

interface Range {
  start: number;
  end: number;
}

interface PeriodsRange {
  start: Date | number;
  end: Date | number;
}

interface PISearch {
  memberId?: string;
  locationList?: PropertyLocation[];
  typeList?: PropertyType[];
  roomsList?: number[];
  bedsList?: number[];
  options?: string[];
  pricesRange?: Range;
  periodsRange?: PeriodsRange;
  squaresRange?: Range;
  text?: string;
}

export interface PropertiesInquiry {
  page: number;
  limit: number;
  sort?: string;
  direction?: Direction;
  search: PISearch;
}
