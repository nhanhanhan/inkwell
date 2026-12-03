// client/src/components/__tests__/PostCard.test.jsx (new, Lecture 22)

import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import { PostCard } from "../PostCard";

test("shows who wrote the post and when it was published", () => {
  const post = {
    id: "1",
    title: "Hello",
    body: "Body text",
    author: { id: "u1", displayName: "Ada" },
    publishedAt: "2026-12-02T12:00:00.000Z",
  };

  render(<PostCard post={post} />);

  expect(screen.getByText(/By Ada/)).toBeInTheDocument();
  expect(document.querySelector("time")).toHaveAttribute("datetime", post.publishedAt);
});

test("falls back gracefully when a post has no author", () => {
  render(<PostCard post={{ id: "2", title: "Orphan", body: "x" }} />);

  expect(screen.getByText(/By Unknown author/)).toBeInTheDocument();
});
