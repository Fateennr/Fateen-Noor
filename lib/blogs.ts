export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  contentMarkdown: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "building-a-portfolio-one-decision-at-a-time",
    title: "Building a portfolio, one decision at a time",
    date: "2025-02-14",
    excerpt:
      "A portfolio is more than a collection of projects. It is a chance to explain the choices behind the work.",
    contentMarkdown: `
A useful portfolio does not need to show everything. It should make it easy to understand what you built, why you built it, and what you learned along the way.

## Start with the story

I like to start with the story of a project before thinking about its presentation. What problem was I trying to solve? Which constraints shaped the result? What would I change with another iteration?

Those questions turn a project list into a more thoughtful record of the work. The same principle applies to the portfolio itself: start small, make the important choices clear, and improve it as the work grows.
`,
  },
  {
    slug: "making-small-projects-easier-to-finish",
    title: "Making small projects easier to finish",
    date: "2024-11-06",
    excerpt:
      "A few practical ways to keep a side project focused, shippable, and useful as a learning exercise.",
    contentMarkdown: `
Small projects are a great way to learn, but they can grow into much larger commitments than intended. A clear first version makes it easier to reach the useful part: building and sharing something that works.

## Keep the first version focused

Choose one main outcome, write down what is out of scope, and make the first version intentionally modest. Once the core path works, you can decide whether extra features are worth the effort.

Finishing a small project gives you a real result to evaluate. You can learn from the decisions you made, collect feedback, and use that experience to choose what to build next.
`,
  },
  {
    slug: "notes-on-learning-by-building",
    title: "Notes on learning by building",
    date: "2024-08-19",
    excerpt:
      "Turning a new idea into a small experiment can make learning more concrete and easier to remember.",
    contentMarkdown: `
When learning a new tool or concept, it helps to connect the theory to something you can run and inspect. A small experiment gives you a place to try ideas and see how they behave.

## Make the learning tangible

Keep the experiment narrow enough that you can understand the result. Take notes on the question you started with, what you tried, and anything that surprised you. Those notes are often more useful later than a list of steps.

The goal is not to make every experiment production-ready. It is to build a clearer mental model, then carry that understanding into the next project.
`,
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
