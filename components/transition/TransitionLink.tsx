"use client";

import Link from "next/link";
import { useTransitionNav } from "./TransitionProvider";

type Props = React.ComponentProps<typeof Link>;

// href（文字列または UrlObject）を遷移先の文字列に直す
function hrefToString(href: Props["href"]): string {
  if (typeof href === "string") return href;
  const { pathname = "", search, query, hash } = href;
  let qs = search ?? "";
  if (!qs && query && typeof query === "object") {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(query)) {
      if (v == null) continue;
      if (Array.isArray(v)) v.forEach((x) => params.append(k, String(x)));
      else params.append(k, String(v));
    }
    const s = params.toString();
    qs = s ? `?${s}` : "";
  }
  const h = hash ? (hash.startsWith("#") ? hash : `#${hash}`) : "";
  return `${pathname ?? ""}${qs}${h}`;
}

/**
 * next/link のラッパー。SPA 遷移のときだけモザイク演出を挟む。
 * 修飾キー付きクリック・外部リンクでは onNavigate 自体が発火しないので素通しになる。
 * 同一パス（ハッシュ違いを含む）は演出せず、Link の既定動作に任せる。
 */
export default function TransitionLink({ href, onNavigate, ...rest }: Props) {
  const { navigate } = useTransitionNav();

  return (
    <Link
      href={href}
      onNavigate={(e) => {
        onNavigate?.(e);
        const target = hrefToString(href);
        const url = new URL(target, window.location.href);
        if (url.pathname === window.location.pathname) return;
        e.preventDefault();
        navigate(`${url.pathname}${url.search}${url.hash}`);
      }}
      {...rest}
    />
  );
}
