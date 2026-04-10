"use client";

import NextLink from "next/link";
import { usePathname, useRouter, useParams as useNextParams } from "next/navigation";
import type { ReactNode } from "react";

type WouterLinkProps = {
  href: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
};

export function Link({ href, className, onClick, children }: WouterLinkProps) {
  return (
    <NextLink href={href} className={className} onClick={onClick}>
      {children}
    </NextLink>
  );
}

export function useLocation(): [string, (path: string) => void] {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  return [pathname, (path: string) => router.push(path)];
}

export function useParams<T extends Record<string, string>>() {
  return ((useNextParams() ?? {}) as T);
}
