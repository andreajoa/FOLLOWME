import { facebookPages } from "./facebook";
import { kwaiPages } from "./kwai";
import { otherNetworkPages } from "./others";
import { tiktokExtraPages } from "./tiktok";
import { twitchPages } from "./twitch";

export const networkDrafts = [
  ...tiktokExtraPages,
  ...facebookPages,
  ...kwaiPages,
  ...twitchPages,
  ...otherNetworkPages,
];
