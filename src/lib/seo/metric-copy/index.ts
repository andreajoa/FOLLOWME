import type { GroupCopy } from "../overrides";
import { caption, earnings, engagementEs } from "./tools";
import { instagramFollowers, instagramLikes, instagramViews } from "./instagram-core";
import { instagramComments, instagramReels, instagramStories } from "./instagram-extra";

// One file per product group, each with native EN, PT-BR and ES (LatAm) copy.
export const groupCopies: GroupCopy[] = [
  earnings,
  caption,
  engagementEs,
  instagramFollowers,
  instagramLikes,
  instagramViews,
  instagramReels,
  instagramStories,
  instagramComments,
];
