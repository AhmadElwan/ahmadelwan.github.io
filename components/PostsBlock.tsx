import Image from "next/image";
import { posts as allPosts } from "@/data/posts";
import { profile } from "@/data/profile";

const monthYear = (iso: string) =>
  new Date(iso + "T00:00:00Z")
    .toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })
    .toUpperCase();

export function PostsBlock({ limit }: { limit?: number }) {
  const list = [...allPosts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);

  if (list.length === 0) {
    return (
      <div className="s-empty" data-rv>
        <p className="s-empty-h">First posts are on the way.</p>
        <p>
          I&apos;m starting to post regularly on LinkedIn about engineering and what makes products grow. Each
          post, with its image, will also show up here.
        </p>
        <a className="s-btn" href={profile.contact.linkedin} rel="noopener noreferrer" target="_blank">
          Follow on LinkedIn
        </a>
      </div>
    );
  }
  return (
    <>
      <div className="s-posts-tape" aria-label="Latest posts">
        <div className="s-posts-tape-track">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1 ? "true" : undefined}>
              {list.map((post) => (
                <li key={post.url + k}>
                  <a
                    href={post.url}
                    rel="noopener noreferrer"
                    target="_blank"
                    tabIndex={k === 1 ? -1 : undefined}
                    data-cta="post_ticker"
                    data-cta-loc="posts"
                  >
                    {post.title}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <ul className="s-posts">
        {list.map((post) => (
          <li key={post.url} className="s-post" data-rv>
            <time className="s-stamp" dateTime={post.date}>
              <span>
                <b>{post.date.slice(8, 10)}</b>
                <i>{monthYear(post.date)}</i>
              </span>
            </time>
            {post.image ? <Image src={post.image} alt={post.title} width={1080} height={1350} /> : null}
            <div className="s-post-b">
              <h3>{post.title}</h3>
              <p>{post.summary}</p>
              <a href={post.url} rel="noopener noreferrer" target="_blank" className="s-link">
                Read on LinkedIn
              </a>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
