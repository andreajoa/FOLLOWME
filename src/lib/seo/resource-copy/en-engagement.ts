import type { Draft } from "../content";

export default {
  "locale": "en",
  "group": "engagement",
  "title": "Engagement rate calculator",
  "slug": "tools/engagement-rate-calculator",
  "kind": "tool",
  "intro": "The FollowMe engagement rate calculator measures average interactions per post relative to your follower base. Add up the same kinds of interactions across the posts, divide by the number of posts and followers, then multiply by one hundred. The result is a percentage you can reproduce from the three inputs.",
  "steps": [
    "Define the set of interaction types.",
    "Add the actions across the chosen posts.",
    "Enter the post count and the follower baseline.",
    "Compare the result with an equally defined sample."
  ],
  "comparison": "This formula uses followers. A rate based on reach has a different denominator.",
  "faq": [
    {
      "q": "Does one person count more than once?",
      "a": "Yes. A person who likes and comments contributes two actions when both types are included."
    },
    {
      "q": "Why divide by the number of posts?",
      "a": "That step turns the total actions across your sample into average actions per post."
    },
    {
      "q": "What happens if there are no posts?",
      "a": "The average has no denominator and the calculator asks for a valid positive count."
    },
    {
      "q": "Can I include paid likes in a campaign report?",
      "a": "Record them separately and label any sample that includes a paid intervention."
    },
    {
      "q": "Can the output tell me how many people saw the work?",
      "a": "Reach is measured separately. This percentage uses the follower base."
    }
  ],
  "tool": "engagement",
  "sections": [
    {
      "heading": "Choose what a reaction means in this report",
      "paragraphs": [
        "Decide which actions count before entering a total. You might include likes and comments when both are visible for every post. If you have access to saves and shares for the full sample, you can include those too. Write down the definition next to the result. One account can perform several actions, including on the same post, so the numerator measures actions. Counting people who engaged would require a different input and a different label."
      ]
    },
    {
      "heading": "Work through a three-post example",
      "paragraphs": [
        "Suppose three photography lessons receive thirty, fifty and forty interactions. The total is one hundred and twenty. With a base of two thousand followers, first divide the total by three to get forty actions per lesson. Dividing forty by two thousand yields 0.02. Multiplying by one hundred gives an engagement rate of two percent per post. Enter 120, 3 and 2000 to check the arithmetic. Adding another lesson requires updating both the total interactions and the post count."
      ]
    },
    {
      "heading": "Match the dates of the inputs",
      "paragraphs": [
        "A post published this morning has had less opportunity to collect reactions than a lesson pinned last season. Compare posts after a similar length of exposure when studying their launches. Keep track of any paid distribution or collaboration. If the follower base changed dramatically during the sample, calculate an individual rate with the base observed for each lesson. A single current follower count can conceal that change and make early posts look unusually weak."
      ]
    },
    {
      "heading": "Interpret the percentage before choosing the next post",
      "paragraphs": [
        "Read the result alongside its component counts. The same percentage can describe a small, active group or a much larger publication. Look at which lesson drew questions that your next video could answer. If you are reviewing a service for likes, record that intervention separately so organic responses remain interpretable. The rate helps you compare samples with consistent definitions. It cannot tell you how many followers saw a post, who bought a product or which reaction caused a sale."
      ]
    }
  ],
  "platform": "instagram",
  "metric": "likes"
} satisfies Draft;
