// Converts authored link tokens in content JSON into real anchors.
//   [[slug|anchor text]]             -> /services/<slug>/
//   [[blog:slug|anchor text]]        -> /blog/<slug>/
//   [[loc:state|anchor]]             -> /locations/<state>/
//   [[loc:state/city|anchor]]        -> /locations/<state>/<city>/
//   [[tel|anchor]]                   -> tel: link to the primary 24/7 line
// Content is first-party authored data (trusted), rendered with set:html.
const PHONE_HREF = "tel:+18779278127";

export function linkify(text = "") {
  return text
    .replace(/\[\[tel\|([^\]]+)\]\]/g, `<a href="${PHONE_HREF}" class="callphone">$1</a>`)
    .replace(/\[\[blog:([a-z0-9-]+)\|([^\]]+)\]\]/g, '<a href="/blog/$1/">$2</a>')
    .replace(/\[\[loc:([a-z0-9-]+(?:\/[a-z0-9-]+)?)\|([^\]]+)\]\]/g, '<a href="/locations/$1/">$2</a>')
    .replace(/\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g, '<a href="/services/$1/">$2</a>');
}
