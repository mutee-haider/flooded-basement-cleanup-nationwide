// Converts authored link tokens in content JSON into real anchors.
//   [[slug|anchor text]]        -> /services/<slug>/
//   [[blog:slug|anchor text]]   -> /blog/<slug>/
// Content is first-party authored data (trusted), rendered with set:html.
export function linkify(text = "") {
  return text
    .replace(/\[\[blog:([a-z0-9-]+)\|([^\]]+)\]\]/g, '<a href="/blog/$1/">$2</a>')
    .replace(/\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g, '<a href="/services/$1/">$2</a>');
}
