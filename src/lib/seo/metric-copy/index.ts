import type { GroupCopy } from "../overrides";
import { caption, earnings, engagementEs } from "./tools";
import { instagramFollowers, instagramLikes, instagramViews } from "./instagram-core";
import { instagramComments, instagramReels, instagramStories } from "./instagram-extra";
import { tiktokFollowers, tiktokLikes, tiktokViews } from "./tiktok";
import { vsFolzora, vsGanar, vsGrowvib, vsSigai, vsSuma, vsTopfama } from "./comparisons";
import { api, brFollowers, budget, card, noPassword, pix, resellers } from "./specials";
import { brLikes, followerPrices, igSaves, worldFollowers } from "./pt-longtail";
import { youtubeHours, youtubeLikes, youtubeSubscribers, youtubeViews } from "./youtube";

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
  tiktokFollowers,
  tiktokLikes,
  tiktokViews,
  youtubeSubscribers,
  youtubeViews,
  youtubeLikes,
  youtubeHours,
  noPassword,
  card,
  pix,
  brLikes,
  worldFollowers,
  followerPrices,
  igSaves,
  brFollowers,
  budget,
  resellers,
  api,
  vsFolzora,
  vsGrowvib,
  vsSigai,
  vsTopfama,
  vsGanar,
  vsSuma,
];
