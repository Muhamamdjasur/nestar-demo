import { BoardArticleCategory, BoardArticleStatus } from "@/libs/enums/board-article.enum";
import { BoardArticle } from "@/libs/types/board-article/board-article";
import { Member } from "@/libs/types/member/member";

const article = (
  articleCategory: BoardArticleCategory,
  _id: string,
  createdAt: string,
  memberNick: string,
  articleTitle: string,
  articleViews: number,
  articleLikes: number,
  articleImage: string = "",
): BoardArticle => ({
  _id,
  articleCategory,
  articleStatus: BoardArticleStatus.ACTIVE,
  articleTitle,
  articleContent: "",
  articleImage,
  articleViews,
  articleLikes,
  articleComments: 0,
  memberId: "",
  memberData: { memberNick } as Member,
  createdAt: new Date(createdAt),
  updatedAt: new Date(createdAt),
});

const { FREE, RECOMMEND, NEWS, HUMOR } = BoardArticleCategory;

export interface CommunityBoard {
  total: number;
  pages: BoardArticle[][];
}

/** static data: articles of every page as nestar.uz returns them **/
export const communityBoards: Record<BoardArticleCategory, CommunityBoard> = {
  [FREE]: {
    total: 20,
    pages: [
      [
        article(FREE, "6965da51d9756de02ddda7d7", "2026-01-13T05:38:25.109Z", "Martin", "Coming soon", 77, 31, "/uploads/article/ac5f79b5-07d5-4f4a-8da4-262c9be9b797.png"),
        article(FREE, "6968ce92d9756de02dddaee1", "2026-01-15T11:25:06.008Z", "neo", "hi hi", 26, 10),
        article(FREE, "69815bc5d9756de02ddde532", "2026-02-03T02:21:57.222Z", "PNU", "help me", 9, 6),
        article(FREE, "69957c08d9756de02dde0493", "2026-02-18T08:44:56.480Z", "menbu", "test", 12, 7),
      ],
      [
        article(FREE, "69c65946d9756de02dde3610", "2026-03-27T10:17:42.921Z", "Tina", "Good Mood", 4, 2),
        article(FREE, "69e241ead9756de02dde502c", "2026-04-17T14:21:30.638Z", "owen", "ssaas", 1, 0),
        article(FREE, "69e4c374d9756de02dde54f6", "2026-04-19T11:58:44.650Z", "jack2026", "URGENT", 1, 1),
        article(FREE, "69eb7b24d9756de02dde64e8", "2026-04-24T14:16:04.456Z", "Justin", "MIT 35", 4, 1),
        article(FREE, "69edde34d9756de02dde6d24", "2026-04-26T09:43:16.441Z", "fkhaaan", "MIT 37", 3, 2, "/uploads/article/7b5a8567-a218-4ede-96c2-df06a451fed7.jpeg"),
        article(FREE, "6a0bc81fd9756de02dde956d", "2026-05-19T02:17:03.364Z", "Vandam", "smt", 1, 1),
      ],
      [
        article(FREE, "6a12d65dd9756de02dde9f89", "2026-05-24T10:43:41.102Z", "Abdulla", "Article", 0, 0),
        article(FREE, "6a37f832d9756de02ddeb9fe", "2026-06-21T14:41:54.933Z", "123asdasd", "shard", 1, 0, "/uploads/article/c3d2e0ef-0c36-464d-919a-e606070d6442.jpg"),
        article(FREE, "6a9a8d52bc04a06579ffe022", "2026-09-04T09:20:18.323Z", "muzaffar", "Muza article", 1, 1),
        article(FREE, "6aaa66aebc04a06579001342", "2026-09-16T09:51:42.862Z", "ALBERT", "000", 1, 1),
        article(FREE, "6aba4d1abc04a065790027fd", "2026-09-28T11:18:50.287Z", "ALBERT", "ikjhikjh", 0, 0),
        article(FREE, "6abe3e3310494aa595084027", "2026-10-01T11:04:19.939Z", "Justin", "This is hero", 2, 1),
      ],
      [
        article(FREE, "6b265d8903b6b12ee338a625", "2026-12-19T10:33:45.053Z", "ALEX", "bhfhjjhjfdjfd", 1, 0),
        article(FREE, "6b267d5f03b6b12ee338a6e8", "2026-12-19T12:49:35.470Z", "Oscar", "dsfghdfg", 1, 0),
      ],
    ],
  },
  [RECOMMEND]: {
    total: 19,
    pages: [
      [
        article(RECOMMEND, "69688898d9756de02dddadde", "2026-01-15T06:26:32.148Z", "DANIEL", "MIT ", 14, 5),
        article(RECOMMEND, "69815c28d9756de02ddde545", "2026-02-03T02:23:36.206Z", "PNU", "info nestjs", 13, 4, "/uploads/article/b63a1192-b79c-4ad1-8d82-829d7e00d079.png"),
        article(RECOMMEND, "6995b5cdd9756de02dde0511", "2026-02-18T12:51:25.213Z", "menbu", "test", 1, 0),
        article(RECOMMEND, "6995e7e5d9756de02dde054e", "2026-02-18T16:25:09.615Z", "menbu", "test", 2, 0),
        article(RECOMMEND, "6995e7f0d9756de02dde0551", "2026-02-18T16:25:20.370Z", "menbu", "test", 1, 0),
        article(RECOMMEND, "6995e7f1d9756de02dde0554", "2026-02-18T16:25:21.121Z", "menbu", "test", 0, 0),
      ],
      [
        article(RECOMMEND, "6995e7f1d9756de02dde0557", "2026-02-18T16:25:21.817Z", "menbu", "test", 0, 0),
        article(RECOMMEND, "6995e7f1d9756de02dde055a", "2026-02-18T16:25:21.990Z", "menbu", "test", 0, 0),
        article(RECOMMEND, "6995e7f2d9756de02dde055d", "2026-02-18T16:25:22.167Z", "menbu", "test", 0, 0),
        article(RECOMMEND, "6995e7f2d9756de02dde0560", "2026-02-18T16:25:22.313Z", "menbu", "test", 0, 0),
        article(RECOMMEND, "6995e7f2d9756de02dde0563", "2026-02-18T16:25:22.472Z", "menbu", "test", 1, 0),
        article(RECOMMEND, "6995e7f2d9756de02dde0566", "2026-02-18T16:25:22.639Z", "menbu", "test", 0, 0),
      ],
      [
        article(RECOMMEND, "6995e7f2d9756de02dde0569", "2026-02-18T16:25:22.797Z", "menbu", "test", 0, 0),
        article(RECOMMEND, "6995e7f2d9756de02dde056c", "2026-02-18T16:25:22.963Z", "menbu", "test", 1, 0),
        article(RECOMMEND, "6995e7f3d9756de02dde056f", "2026-02-18T16:25:23.131Z", "menbu", "test", 0, 0),
        article(RECOMMEND, "6a0dd4e5d9756de02dde9948", "2026-05-20T15:36:05.265Z", "tommy", "just for testing", 2, 1, "/uploads/article/97e0c6e7-dd67-46d1-ad55-911417ab4e94.jpeg"),
        article(RECOMMEND, "6a3530a3d9756de02ddeb7d1", "2026-06-19T12:05:55.954Z", "Jarvis", "Worth-to-visit place", 0, 1, "/uploads/article/15d6a520-8ad5-4abb-a8e1-c11cf6bfad2a.jpg"),
        article(RECOMMEND, "6b27c4a103b6b12ee338a841", "2026-12-20T12:05:53.269Z", "mirzaahmad", "llll", 0, 0),
      ],
      [
        article(RECOMMEND, "6b2a547f03b6b12ee338aa29", "2026-12-22T10:44:15.134Z", "Oscar", "unpopular onion", 1, 1),
      ],
    ],
  },
  [NEWS]: {
    total: 8,
    pages: [
      [
        article(NEWS, "6965da83d9756de02ddda7e9", "2026-01-13T05:39:15.625Z", "Martin", "Building Ethics", 19, 13, "/uploads/article/1ef6d7af-37b4-437e-8592-616676e7d4ec.png"),
        article(NEWS, "6968795ed9756de02dddad6d", "2026-01-15T05:21:34.057Z", "DANIEL", "hello world", 12, 3),
        article(NEWS, "698b3a26d9756de02dddf09c", "2026-02-10T14:01:10.890Z", "Jacob", "Greeting", 6, 2, "/uploads/article/7100c52c-02ce-4785-8fee-5cef59203878.jpg"),
        article(NEWS, "699b39b2d9756de02dde0cd2", "2026-02-22T17:15:30.896Z", "Shokhrukh", "Affordable Houses", 3, 1, "/uploads/article/b73c494f-eb22-4544-ac74-c0d1e61b7b56.jpg"),
        article(NEWS, "69e241a1d9756de02dde5020", "2026-04-17T14:20:17.031Z", "owen", "MIT 36 DAN SALOM", 5, 2),
        article(NEWS, "6a02f936d9756de02dde8962", "2026-05-12T09:56:06.075Z", "Richard", "very nice", 3, 0, "/uploads/article/e3635d06-5ea4-48a6-8193-b4f41f5be1ba.png"),
      ],
      [
        article(NEWS, "6b26957503b6b12ee338a747", "2026-12-19T14:32:21.068Z", "Mason", "tashkent", 1, 1),
        article(NEWS, "6b27872f03b6b12ee338a7d8", "2026-12-20T07:43:43.843Z", "mirzaahmad", "nomad", 1, 0),
      ],
    ],
  },
  [HUMOR]: {
    total: 9,
    pages: [
      [
        article(HUMOR, "6965da2ed9756de02ddda7c5", "2026-01-13T05:37:50.461Z", "Martin", "Great", 19, 8),
        article(HUMOR, "697603e9d9756de02dddd67e", "2026-01-25T11:52:09.787Z", "JasonStatham", "Test demo", 10, 1),
        article(HUMOR, "697a241fd9756de02ddddd28", "2026-01-28T14:58:39.641Z", "agent007", "Aaaaaa", 4, 1),
        article(HUMOR, "698d6576d9756de02dddf450", "2026-02-12T05:30:30.308Z", "JasonStatham", "Puzzle to Solve", 4, 1),
        article(HUMOR, "69a0407cd9756de02dde12fe", "2026-02-26T12:45:48.803Z", "Scott1", "ads", 1, 0),
        article(HUMOR, "69c1088ed9756de02dde34c4", "2026-03-23T09:31:58.035Z", "Jason", "Something", 1, 1),
      ],
      [
        article(HUMOR, "6a105b95d9756de02dde9d33", "2026-05-22T13:35:17.487Z", "Acel", "Testing", 4, 3, "/uploads/article/a96affe0-7909-4d52-8588-be440961a08e.jpeg"),
        article(HUMOR, "6aa0d4cbbc04a065790004b4", "2026-09-09T03:38:51.766Z", "Huzuriy", "For Martin", 1, 0),
        article(HUMOR, "6b311b7803b6b12ee338b702", "2026-12-27T14:06:48.771Z", "Justin", "hello", 1, 0),
      ],
    ],
  },
};
