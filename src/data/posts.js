import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function parsePostFile(fileName) {
  const slug = fileName.replace(/\.md$/, "");
  const fullPath = path.join(POSTS_DIR, fileName);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title ?? slug,
    excerpt: data.excerpt ?? "",
    date: data.date ? String(data.date) : "",
    readTime: data.readTime ?? "",
    content: marked.parse(content),
  };
}

export function getAllPosts() {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map(parsePostFile)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug) {
  if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
    return null;
  }

  const fileName = `${slug}.md`;
  const fullPath = path.join(POSTS_DIR, fileName);
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  return parsePostFile(fileName);
}
