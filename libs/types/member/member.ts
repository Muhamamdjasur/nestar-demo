import { MemberAuthType, MemberStatus, MemberType } from "@/libs/enums/member.enum";
import { MeFollowed } from "@/libs/types/follow/follow";
import { MeLiked } from "@/libs/types/like/like";

export interface Member {
  _id: string;
  memberType: MemberType;
  memberStatus: MemberStatus;
  memberAuthType: MemberAuthType;
  memberPhone: string;
  memberNick: string;
  memberFullName?: string;
  memberImage: string;
  memberAddress?: string;
  memberDesc?: string;
  memberProperties: number;
  memberArticles: number;
  memberFollowers: number;
  memberFollowings: number;
  memberPoints: number;
  memberLikes: number;
  memberViews: number;
  memberComments: number;
  memberRank: number;
  memberWarnings: number;
  memberBlocks: number;
  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  accessToken?: string;
  /** from aggregation **/
  meLiked?: MeLiked[];
  meFollowed?: MeFollowed[];
}

export interface TotalCounter {
  total: number;
}

export interface Members {
  list: Member[];
  metaCounter: TotalCounter[];
}
