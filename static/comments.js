(() => {
  const section = document.getElementById("comments");
  const list = document.getElementById("comments-list");
  const form = document.getElementById("comment-form");
  const status = document.getElementById("comments-status");
  if (!section || !list || !form || !status) {
    return;
  }

  const articleId = section.getAttribute("data-article-id");
  if (!articleId) {
    return;
  }

  const apiUrl = `/api/comments/${encodeURIComponent(articleId)}`;

  function setStatus(message, state) {
    status.textContent = message;
    if (state) {
      status.dataset.state = state;
    } else {
      delete status.dataset.state;
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseLines(text) {
    return String(text || "")
      .split("\n")
      .map((line) => line.trimEnd())
      .filter((line) => line.length > 0)
      .map((line) => {
        const parts = line.split("\t");
        if (parts.length < 4) {
          return null;
        }
        const [id, author, createdAt, ...bodyParts] = parts;
        return {
          id,
          author,
          createdAt,
          body: bodyParts.join("\t"),
        };
      })
      .filter(Boolean);
  }

  function renderComments(comments) {
    if (!comments.length) {
      list.innerHTML = `<p class="comments-empty">No comments yet.</p>`;
      return;
    }
    list.innerHTML = comments
      .map(
        (comment) => `
<article class="comment">
  <header class="comment-meta">
    <span class="comment-author">${escapeHtml(comment.author)}</span>
    <time datetime="${escapeHtml(comment.createdAt)}">${escapeHtml(comment.createdAt)} UTC</time>
  </header>
  <p class="comment-body">${escapeHtml(comment.body).replace(/\n/g, "<br>")}</p>
</article>`,
      )
      .join("");
  }

  async function loadComments() {
    setStatus("Loading comments…", "pending");
    try {
      const response = await fetch(apiUrl, { method: "GET" });
      const text = await response.text();
      if (!response.ok) {
        setStatus(text || `Could not load comments (${response.status})`, "error");
        return;
      }
      renderComments(parseLines(text));
      if (status.dataset.state !== "ok") {
        setStatus("", "");
      }
    } catch (_err) {
      setStatus("Network error loading comments.", "error");
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setStatus("Posting…", "pending");

    const author = String(new FormData(form).get("author") || "").trim();
    const body = String(new FormData(form).get("body") || "").trim();
    if (!author || !body) {
      setStatus("Name and comment are required.", "error");
      return;
    }

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "content-type": "text/plain;charset=utf-8" },
        body: `${author}\n${body}`,
      });
      const text = await response.text();
      if (!response.ok) {
        setStatus(text || `Could not post (${response.status})`, "error");
        return;
      }
      form.reset();
      setStatus("Thanks — your comment was posted.", "ok");
      await loadComments();
    } catch (_err) {
      setStatus("Network error. Try again.", "error");
    }
  });

  loadComments();
})();
