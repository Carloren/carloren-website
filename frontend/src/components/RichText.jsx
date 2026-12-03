import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { localePath } from '../utils/locale.js';
import { parseRichText } from '../utils/richText.js';

// Text with *Title* and [link](href) markup (utils/richText.js). Page paths
// get the language; other websites open in a new tab.
function RichText({ text, language }) {
  return parseRichText(text).map((part, i) => {
    if (part.em) return <em key={i}>{part.text}</em>;
    if (part.href?.startsWith('/')) return <Link key={i} to={localePath(language, part.href)}>{part.text}</Link>;
    if (part.href?.startsWith('http')) return <a key={i} href={part.href} target="_blank" rel="noopener">{part.text}</a>;
    if (part.href) return <a key={i} href={part.href}>{part.text}</a>; // mailto:
    return <Fragment key={i}>{part.text}</Fragment>;
  });
}

export default RichText;
