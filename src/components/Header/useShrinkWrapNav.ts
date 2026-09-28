import { useLayoutEffect } from 'react';

function textHeight(link: HTMLElement) {
  const range = document.createRange();
  range.selectNodeContents(link);
  return range.getBoundingClientRect().height;
}

function contentRight(link: HTMLElement) {
  let right = -Infinity;
  const walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) right = Math.max(right, rect.right);
  }
  for (const icon of link.querySelectorAll('svg')) {
    right = Math.max(right, icon.getBoundingClientRect().right);
  }
  return right;
}

function innerRight(link: HTMLElement) {
  const style = getComputedStyle(link);
  return (
    link.getBoundingClientRect().right -
    parseFloat(style.borderRightWidth) -
    parseFloat(style.paddingRight)
  );
}

// No extra line, and no text spilling sideways (a word can't break further)
function fits(link: HTMLElement, height: number) {
  return textHeight(link) <= height + 0.5 && contentRight(link) <= innerRight(link) + 0.5;
}

// Binary search for the narrowest width that still fits
function tightWidth(link: HTMLElement, currentWidth: number, height: number) {
  let lo = 0;
  let hi = currentWidth;
  while (hi - lo > 1) {
    const mid = (lo + hi) / 2;
    link.style.inlineSize = `${mid}px`;
    if (fits(link, height)) hi = mid;
    else lo = mid;
  }
  return Math.ceil(hi);
}

function fitLinks(header: HTMLElement) {
  const links = header.querySelectorAll<HTMLElement>('.cds--header__menu-bar > li > a');
  links.forEach((link) => link.style.removeProperty('inline-size'));

  for (const link of links) {
    const lineHeight = parseFloat(getComputedStyle(link).lineHeight);
    const height = textHeight(link);
    if (height < lineHeight * 1.5) continue; // single line

    link.style.inlineSize = `${tightWidth(link, link.getBoundingClientRect().width, height)}px`;
  }
}

export function useShrinkWrapNav(headerId: string, deps: unknown[]) {
  useLayoutEffect(() => {
    const header = document.getElementById(headerId);
    if (!header) return;

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => fitLinks(header));
    };

    fitLinks(header);
    const observer = new ResizeObserver(schedule);
    observer.observe(header);
    document.fonts?.ready.then(schedule);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerId, ...deps]);
}
