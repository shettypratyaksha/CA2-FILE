import React from "react";

const blogPosts = [
  {
    title: "Getting Started with React",
    date: "2025-01-01",
    content: "React is a powerful library for building interactive user interfaces..."
  },
  {
    title: "My Full Stack Journey",
    date: "2025-02-15",
    content: "I started learning full stack development to create end-to-end web apps..."
  },
];

export default function Blog() {
  return (
    <div className="blog">
      <h2>Blog</h2>
      {blogPosts.map((post, idx) => (
        <div key={idx} className="blog-post">
          <h3>{post.title}</h3>
          <small>{post.date}</small>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}
