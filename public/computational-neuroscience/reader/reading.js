// These enhancements are loaded only by this course's Markdown notes.
const course = document.querySelector(".cn-course");
const article = course?.closest("article");
if (article) setup(article);

function setup(article) {
  const storage = {
    get(key) { try { return localStorage.getItem("notesx:cn:" + key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem("notesx:cn:" + key, value); } catch {} }
  };
  const page = article.closest(".note-page");
  const toc = page.querySelector(".note-toc");
  const mainTitle = page.querySelector("h1");
  const path = location.pathname;
  const end = article.querySelector(".cn-end");
  const complete = end.querySelector("button");
  const progress = document.createElement("progress");
  progress.className = "cn-progress";
  progress.setAttribute("aria-label", "Reading progress");
  progress.max = 1;
  progress.value = 0;
  page.prepend(progress);
  page.id = "top";

  // Keep the NotesX shell. Use the subject's actual name in this breadcrumb.
  const subject = page.querySelector('.breadcrumb a[href="/computational-neuroscience/"]');
  if (subject) subject.textContent = "Computational Neuroscience";
  if (mainTitle.textContent.includes(" — ")) {
    const [name, ...subtitle] = mainTitle.textContent.split(" — ");
    const sub = document.createElement("span");
    sub.className = "cn-subtitle";
    sub.textContent = subtitle.join(" — ");
    const separator = document.createElement("span");
    separator.className = "cn-sr";
    separator.textContent = " — ";
    mainTitle.replaceChildren(name, separator, sub);
  }

  const links = [...page.querySelectorAll(".note-toc-link")];
  const list = toc?.querySelector(".note-toc-list");
  if (toc) {
    const wide = matchMedia("(min-width: 80rem)");
    const moveCourse = () => {
      if (wide.matches) toc.prepend(course);
      else article.prepend(course);
    };
    wide.addEventListener("change", moveCourse);
    moveCourse();
    const sections = links.map(link => document.getElementById(link.hash.slice(1)));
    for (const heading of sections.filter(Boolean)) {
      const anchor = document.createElement("a");
      anchor.className = "cn-anchor";
      anchor.href = "#" + heading.id;
      anchor.setAttribute("aria-label", "Link to " + heading.textContent);
      anchor.textContent = "#";
      heading.append(anchor);
    }
  }
  for (const citation of article.querySelectorAll('sup a[href^="#ref-"]')) {
    citation.setAttribute("aria-label", "Reference " + citation.textContent);
  }
  for (const figure of article.querySelectorAll(".cn-figure")) {
    const caption = figure.nextElementSibling;
    if (caption?.matches("p") && caption.firstElementChild?.matches("em")) {
      const text = document.createElement("figcaption");
      text.textContent = caption.textContent;
      figure.append(text);
      caption.remove();
    }
    const button = figure.querySelector("button");
    if (!button) continue;
    const img = figure.querySelector("img");
    const src = img.getAttribute("src");
    const small = figure.querySelector("source");
    button.hidden = false;
    button.addEventListener("click", () => {
      const hide = figure.dataset.mode !== "test";
      figure.dataset.mode = hide ? "test" : "read";
      small?.setAttribute("srcset", src + (hide ? "#portrait-test" : "#portrait"));
      img.src = src + (hide ? "#test" : "");
      button.textContent = hide ? "Show labels" : "Hide labels";
    });
  }

  let done = storage.get("complete:" + path) === "1";
  function paintCompletion() {
    complete.setAttribute("aria-pressed", String(done));
    complete.textContent = done ? "✓ Lesson completed" : "Mark lesson complete";
    for (const link of course.querySelectorAll("a")) {
      const finished = link.pathname === path ? done : storage.get("complete:" + link.pathname) === "1";
      if (finished) link.dataset.complete = "true";
      else delete link.dataset.complete;
    }
  }
  complete.hidden = false;
  complete.addEventListener("click", () => {
    done = !done;
    storage.set("complete:" + path, done ? "1" : "0");
    paintCompletion();
  });
  paintCompletion();

  // Save a location relative to its heading, so line wrapping or rotation
  // changes the target less than restoring a single absolute pixel offset.
  const headings = [...article.querySelectorAll("h2[id]")];
  let position;
  let frame = 0;
  let active;
  function update() {
    frame = 0;
    const top = article.getBoundingClientRect().top + scrollY;
    const distance = end.getBoundingClientRect().bottom + scrollY - top - innerHeight + 64;
    const fraction = (scrollY - top + 64) / Math.max(1, distance);
    progress.value = Math.min(1, Math.max(0, fraction));
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    const heading = headings.findLast(node => node.getBoundingClientRect().top <= 156);
    const current = atEnd ? headings.at(-1) : heading ?? headings[0];
    if (current && active !== current) {
      active = current;
      for (const link of links) {
        if (link.hash.slice(1) !== active.id) {
          link.removeAttribute("aria-current");
          continue;
        }
        link.setAttribute("aria-current", "location");
        // Follow only the horizontal strip. Never change the document scroll.
        if (list && list.scrollWidth > list.clientWidth && !list.matches(":focus-within")) {
          list.scrollLeft = link.offsetLeft - list.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
        }
      }
    }
    position = {
      id: heading?.id ?? "",
      offset: heading ? -heading.getBoundingClientRect().top : scrollY
    };
  }
  const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
  const save = () => {
    update();
    storage.set("position:" + path, JSON.stringify(position));
  };
  const restore = () => {
    const navigation = performance.getEntriesByType("navigation")[0];
    if (!location.hash && !scrollY && navigation?.type !== "back_forward") {
      try {
        const saved = JSON.parse(storage.get("position:" + path));
        if (saved && Number.isFinite(saved.offset)) {
          const heading = saved.id && document.getElementById(saved.id);
          const top = (heading ? heading.getBoundingClientRect().top : 0) + saved.offset;
          window.scrollTo({ top, behavior: "instant" });
        }
      } catch {}
    }
    update();
  };
  addEventListener("scroll", requestUpdate, { passive: true });
  addEventListener("resize", requestUpdate);
  addEventListener("pagehide", save);
  document.addEventListener("visibilitychange", () => { if (document.hidden) save(); });
  article.addEventListener("toggle", requestUpdate, true);
  if (document.readyState === "complete") restore();
  else addEventListener("load", restore, { once: true });
}
