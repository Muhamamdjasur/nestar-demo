import { BoardArticleCategory, BoardArticleStatus } from "@/libs/enums/board-article.enum";
import { MeLiked } from "@/libs/types/like/like";
import { Member } from "@/libs/types/member/member";

export interface BoardArticle {
  _id: string;
  articleCategory: BoardArticleCategory;
  articleStatus: BoardArticleStatus;
  articleTitle: string;
  articleContent: string;
  articleImage?: string;
  articleViews: number;
  articleLikes: number;
  articleComments: number;
  memberId: string;
  createdAt: Date;
  updatedAt: Date;
  /** from aggregation **/
  memberData?: Member;
  meLiked?: MeLiked[];
}
