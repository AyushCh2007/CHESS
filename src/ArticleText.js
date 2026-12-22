export function readMinutes(text) {
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 210));
}
export function experienceSections(text) {
  const sentences = text.split(/(?<=[.!?])\s+/);
  const sections = [];
  for (const sentence of sentences) {
    let heading;
    if (
      /^(my take ?away|some tips|my advice|my suggestion|few tips|i would suggest)/i.test(
        sentence,
      )
    )
      heading = "Advice for applicants";
    else if (
      /^(in (the |my )?personal interview|in (the |my )?technical (round|interview)|for (the )?technical round|in (the |my )?hr round)/i.test(
        sentence,
      )
    )
      heading = "Interview experience";
    else if (
      /^(the first (round|stage)|first round|there were .*rounds)/i.test(
        sentence,
      )
    )
      heading = "Selection process";
    let current = sections[sections.length - 1];
    if (
      !current ||
      (heading &&
        current.heading !== heading &&
        !sections.some((s) => s.heading === heading))
    ) {
      current = { heading: heading || "Placement experience", paragraphs: [] };
      sections.push(current);
    }
    const parts = current.paragraphs;
    if (!parts.length || parts[parts.length - 1].length > 315)
      parts.push(sentence);
    else parts[parts.length - 1] += " " + sentence;
  }
  return sections;
}
