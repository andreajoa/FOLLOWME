import type { GroupCopy } from "../overrides";
import { caption, earnings, engagementEs } from "./tools";
import { instagramFollowers, instagramLikes, instagramViews } from "./instagram-core";

// One file per product group, each with native EN, PT-BR and ES (LatAm) copy.
export const groupCopies: GroupCopy[] = [
  earnings,
  caption,
  engagementEs,
  instagramFollowers,
  instagramLikes,
  instagramViews,
];
