import type { Draft } from "../content";

export default {
  "locale": "en",
  "group": "yt-hours",
  "title": "Which YouTube watch hours count towards eligibility?",
  "slug": "guides/which-youtube-watch-hours-count-towards-eligibility",
  "kind": "article",
  "intro": "YouTube counts eligible watch time on public long-form videos toward its public watch-hour threshold. Check the Earn tab in YouTube Studio for the figure used in review. FollowMe explains why Analytics may show a larger total, which livestreams qualify and how the separate Shorts route affects your planning.",
  "steps": [
    "Select the intended channel in YouTube Studio.",
    "Open Earn and identify the feature you want.",
    "Check public visibility and the replay status of long-form uploads.",
    "Separate Shorts Feed views and campaign traffic in your notes.",
    "Review the official requirements before applying."
  ],
  "comparison": "Total watch time in Analytics can include activity excluded from the public eligibility figure.",
  "faq": [
    {
      "q": "Do unlisted lessons qualify for public watch hours?",
      "a": "YouTube excludes watch time from unlisted videos from this threshold."
    },
    {
      "q": "Where should I check the status of a past livestream?",
      "a": "Check its saved replay and visibility in Studio, then consult the qualified public hours in Earn."
    },
    {
      "q": "Can I combine Shorts Feed hours with my podcast’s hours?",
      "a": "YouTube assesses qualifying Shorts views separately. Shorts Feed hours do not count toward the long-form threshold."
    },
    {
      "q": "Why did Analytics grow while my eligibility total barely moved?",
      "a": "The reports may use different dates, formats and eligibility filters. Older hours can also leave a rolling window."
    },
    {
      "q": "Who decides whether a channel is admitted?",
      "a": "YouTube reviews the channel. A seller of views or watch time cannot make the eligibility decision."
    }
  ],
  "source": {
    "name": "YouTube · Partner Program",
    "url": "https://support.google.com/youtube/answer/72851"
  },
  "sections": [
    {
      "heading": "Which screen answers a question about eligibility?",
      "paragraphs": [
        "Open YouTube Studio for the channel you intend to submit and select Earn. Read the threshold attached to the feature you want. YouTube offers different levels of access in some markets, so the number for an earlier application opportunity can differ from the conditions for sharing ad revenue. Look at the subscriber condition, the time window and the type of viewing together. A screenshot of the dashboard without its date or feature label loses much of the information you need.",
        "Analytics serves a broader purpose. It helps you understand how people watched the channel and how individual uploads performed. You might set it to lifetime, to a custom month or to a period chosen for an editorial report. The watch time there can be perfectly accurate for that question while differing from the qualified public hours in Earn. Write down the selected dates and the scope of the channel before trying to explain any difference between the two screens."
      ]
    },
    {
      "heading": "What counts as a public long-form hour?",
      "paragraphs": [
        "YouTube’s eligibility documentation identifies qualifying viewing of long-form videos set to public. It excludes watch time associated with private, unlisted and deleted videos, advertising campaigns and Shorts from the long-form threshold. A long podcast episode and a short trailer for the same episode serve different purposes. Put them on separate lines in your report, even if the editing team calls them both part of the same release.",
        "Here is one way to check the arithmetic without assuming qualification. Suppose one hundred people each watched six minutes of the public podcast. Together they generated six hundred minutes, or ten hours of viewing. If this example instead described views from an ad campaign, the conversion from minutes to hours would be identical. The program's treatment of those hours would change. Multiplying a view count by the full duration of the episode would be another mistake because viewers may leave before the closing credits."
      ]
    },
    {
      "heading": "How should you handle live streams and Shorts?",
      "paragraphs": [
        "For a livestream, check what happened to the recording after the broadcast ended. YouTube excludes streams that are unlisted, deleted or not converted into video on demand. A creator who remembers an active live chat can easily assume that every minute of that event remains available to support an application. Open the archive, check the channel, verify its visibility and record whether a replay exists before including the event in a planning estimate.",
        "Public Shorts can contribute to the program’s separate Shorts view requirements when their views qualify. Watch hours from the Shorts Feed do not become long-form hours by dividing minutes by sixty. If a Short introduces viewers to a longer lesson, evaluate each stage on its own terms. Look at the Short’s eligible viewing in its own reporting context, then examine whether people watched the longer lesson and stayed long enough to learn the skill it teaches."
      ]
    },
    {
      "heading": "Why might progress slow even as new videos do well?",
      "paragraphs": [
        "A rolling window moves in both directions. New qualified hours enter while older hours eventually leave. A channel that published a popular series near the beginning of the window could gain watch time on its latest release and still see little net change in its eligibility total. Keep a timeline of significant launches, changes to visibility and paid campaigns. It is often easier to understand a movement by checking those events than by comparing two lifetime totals.",
        "For planning, group your public tutorials by the problem they solve. Watch the sections where viewers leave, read questions about missing steps and identify a natural next lesson. Show the completed result early and include the measurements or settings a viewer needs to reproduce it. That editorial work gives people a reason to spend time with the channel. Store the actual watch-time results alongside the hypothesis so you can decide whether a longer series deserves more production time."
      ]
    },
    {
      "heading": "Can you buy the missing hours or guarantee admission?",
      "paragraphs": [
        "YouTube determines which traffic is valid and reviews the channel under its monetization policies. Its rules prohibit artificial engagement. A service label, an estimated delivery time or a completed order cannot certify watch time for the Partner Program. When eligibility is your objective, rely on the Earn screen, original work and legitimate audience discovery. Once the application becomes available, follow the steps in Studio and read the review outcome there. Keep the evidence of how you made your videos available for your own production records."
      ]
    }
  ],
  "sources": [
    {
      "name": "YouTube · Fake engagement policy",
      "url": "https://support.google.com/youtube/answer/3399767"
    }
  ]
} satisfies Draft;
