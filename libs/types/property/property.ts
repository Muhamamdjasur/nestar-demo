import { PropertyLocation, PropertyStatus, PropertyType } from "@/libs/enums/property.enum";
import { MeLiked } from "@/libs/types/like/like";
import { Member, TotalCounter } from "@/libs/types/member/member";

export interface Property {
  _id: string;
  propertyType: PropertyType;
  propertyStatus: PropertyStatus;
  propertyLocation: PropertyLocation;
  propertyAddress: string;
  propertyTitle: string;
  propertyPrice: number;
  propertySquare: number;
  propertyBeds: number;
  propertyRooms: number;
  propertyViews: number;
  propertyLikes: number;
  propertyComments: number;
  propertyRank: number;
  propertyImages: string[];
  propertyDesc?: string;
  propertyBarter: boolean;
  propertyRent: boolean;
  memberId: string;
  soldAt?: Date;
  deletedAt?: Date;
  constructedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  /** from aggregation **/
  meLiked?: MeLiked[];
  memberData?: Member;
}

export interface Properties {
  list: Property[];
  metaCounter: TotalCounter[];
}
