// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from "react";
import { BlogChrome } from "@/components/blog/blog-chrome";
import { Footer } from "@/components/footer";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return <BlogChrome footer={<Footer />}>{children}</BlogChrome>;
}
