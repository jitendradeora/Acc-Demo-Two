import { Element, Text } from 'html-react-parser'

/** All descendant elements with the given tag name, in document order. */
export function descendants(node: Element, tag: string): Element[] {
  return node.children.flatMap((child) =>
    child instanceof Element ? [...(child.name === tag ? [child] : []), ...descendants(child, tag)] : [],
  )
}

/** Concatenated, trimmed text content of an element. */
export function textOf(node: Element): string {
  return node.children
    .map((child) => (child instanceof Element ? textOf(child) : child instanceof Text ? child.data : ''))
    .join('')
    .trim()
}
