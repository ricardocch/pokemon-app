"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import HeaderAlt from "./HeaderAlt";

export default function HeaderSwitcher() {
  const pathname = usePathname();
  const isRoot = pathname === "/" || pathname === "";

  return isRoot ? <Header /> : <HeaderAlt />;
}
