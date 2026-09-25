"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

export default function WriteblogPage() {
  const router = useRouter();

  // Refs instead of state for form values
  const titleRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);

  // State is only needed for UI changes
  const [preview, setPreview] = useState(false);
  const [previewContent, setPreviewContent] = useState("");
  const [isPublishing, setIsPublishing] = useState(false);

  const handlePreview = () => {
    const content = contentRef.current?.value || "";

    setPreviewContent(content);
    setPreview(true);
  };

  const handleEdit = () => {
    setPreview(false);
  };

  const publishblog = async () => {
    const title = titleRef.current?.value.trim() || "";
    const description =
      descriptionRef.current?.value.trim() || "";
    const content =
      contentRef.current?.value.trim() || "";

    if (!title || !content) {
      alert("Title and content are required.");
      return;
    }

    setIsPublishing(true);

    try {
      const response = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, content }),
      });

      if (!response.ok) {
        const result = (await response.json()) as { error?: string };
        throw new Error(result.error || "Unable to publish blog");
      }

      router.push("/blogs");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to publish blog");
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-white px-6 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-10">
          <p className="text-sm text-neutral-500">
            PORTFOLIO / blogS
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            Write a blog
          </h1>

          <p className="mt-2 text-neutral-400">
            Write your thoughts, experiences and technical
            journey using Markdown.
          </p>
        </div>

        {/* Title */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium">
            Title
          </label>

          <input
            ref={titleRef}
            type="text"
            placeholder="Building my first distributed system"
            className="w-full rounded-lg border border-neutral-800
                       bg-neutral-900 px-4 py-3 outline-none
                       focus:border-white"
          />
        </div>

        {/* Description */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium">
            Description
          </label>

          <textarea
            ref={descriptionRef}
            placeholder="A short description of this blog..."
            rows={3}
            className="w-full resize-none rounded-lg border
                       border-neutral-800 bg-neutral-900 px-4 py-3
                       outline-none focus:border-white"
          />
        </div>

        {/* Editor / Preview */}
        <div className="mb-4 flex items-center justify-between">
          <label className="text-sm font-medium">
            Content
          </label>

          <button
            onClick={preview ? handleEdit : handlePreview}
            className="rounded-lg border border-neutral-700
                       px-4 py-2 text-sm hover:bg-neutral-900"
          >
            {preview ? "Edit Markdown" : "Preview"}
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-neutral-800">

          {!preview ? (
            <textarea
              ref={contentRef}
              placeholder={`# My blog

Today I worked on...

## What I learned

I learned how distributed systems communicate.

### Useful links

[Spring Boot](https://spring.io/projects/spring-boot)

![Architecture](https://example.com/image.png)

<video controls width="100%">
  <source
    src="https://example.com/video.mp4"
    type="video/mp4"
  />
</video>
`}
              className="min-h-[600px] w-full resize-none
                         bg-neutral-950 p-6 font-mono text-sm
                         leading-7 outline-none"
            />
          ) : (
            <article className="prose prose-invert max-w-none p-8">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw]}
              >
                {previewContent}
              </ReactMarkdown>
            </article>
          )}

        </div>

        {/* Markdown Cheatsheet */}
        <div className="mt-6 rounded-xl border border-neutral-800
                        bg-neutral-900/50 p-6">

          <h2 className="mb-4 font-semibold">
            Markdown Cheatsheet
          </h2>

          <div className="grid gap-3 text-sm text-neutral-400 md:grid-cols-2">

            <code># Heading</code>
            <code>**Bold text**</code>
            <code>*Italic text*</code>
            <code>[Link](https://example.com)</code>
            <code>![Image](https://example.com/image.jpg)</code>
            <code>`inline code`</code>
            <code>```js ... ```</code>
            <code>- List item</code>

          </div>

          <div className="mt-6">
            <p className="mb-2 text-sm text-neutral-500">
              Video
            </p>

            <pre className="overflow-x-auto rounded-lg bg-black
                            p-4 text-xs text-neutral-400">
{`<video controls width="100%">
  <source
    src="https://example.com/video.mp4"
    type="video/mp4"
  />
</video>`}
            </pre>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex justify-end gap-3">

          <button
            onClick={() => router.push("/blogs")}
            className="rounded-lg border border-neutral-700
                       px-5 py-3 text-sm hover:bg-neutral-900"
          >
            Cancel
          </button>

          <button
            onClick={publishblog}
            disabled={isPublishing}
            className="rounded-lg bg-white px-6 py-3
                       text-sm font-semibold text-black
                       hover:bg-neutral-200 disabled:cursor-not-allowed
                       disabled:opacity-50"
          >
            {isPublishing ? "Publishing..." : "Publish blog"}
          </button>

        </div>

      </div>
    </main>
  );
}