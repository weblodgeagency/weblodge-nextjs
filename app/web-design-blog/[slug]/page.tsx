import { notFound } from "next/navigation";
import CtaBand from "../../components/CtaBand";
import { BLOG_POSTS } from "../../data/blog-posts";
import { BLOG_NEWER } from "../../data/blog-newer";
import { BLOG_NEWER_2 } from "../../data/blog-newer-2";

type Post = {
  title: string;
  updated?: string;
  author?: string;
  blocks: { tag: string; text: string }[];
};

const ALL_POSTS: Record<string, Post> = {
  ...BLOG_POSTS,
  ...BLOG_NEWER,
  ...BLOG_NEWER_2,
};

export function generateStaticParams() {
  return Object.keys(ALL_POSTS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = ALL_POSTS[slug];
  return {
    title: post ? `${post.title} | MadeByShape` : "Web Design Blog | MadeByShape",
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = ALL_POSTS[slug];
  if (!post) notFound();

  const body = post.blocks.filter((b) => b.tag !== "h1");

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Web Design Blog
          </span>
          <h1>{post.title}</h1>
          {post.updated && <p>Updated on {post.updated}</p>}
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          {body.map((b, i) =>
            b.tag === "h2" || b.tag === "h3" ? (
              <h2 key={i} style={{ fontSize: 32, marginTop: 48 }}>
                {b.text}
              </h2>
            ) : (
              <p key={i}>{b.text}</p>
            )
          )}
          {post.author && (
            <p style={{ marginTop: 48 }}>
              <em>{post.author}</em>
            </p>
          )}
          <p style={{ marginTop: 32 }}>
            <a href="/web-design-blog/">← Back to the blog</a>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
