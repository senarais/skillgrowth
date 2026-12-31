// Turns a Career Consult conversation into a Markdown document: the title as
// the top heading, then one section per message with who sent it and when.
export function consultToMarkdown(title, messages, { you, consultant, formatDateTime }) {
  // The title is cut from the first message, which can contain line breaks.
  const parts = [`# ${title.replace(/\s+/g, ' ').trim()}`]
  for (const m of messages) {
    const who = m.role === 'user' ? you : consultant
    parts.push(`## ${who} — ${formatDateTime(m.created_at)}`, m.content)
  }
  return `${parts.join('\n\n')}\n`
}
