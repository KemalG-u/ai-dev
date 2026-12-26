import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { RootProvider } from "fumadocs-ui/provider/next";
import type { Metadata } from "next";

import "fumadocs-ui/style.css";

import { SentryUser } from "@/components/SentryUser";
import { source } from "@/lib/source";

export const metadata: Metadata = {
  title: { default: "Hackbot Docs", template: "%s | Hackbot Docs" },
};

// A root layout of its own, separate from the console's: the console's global
// styles target bare elements and would override Fumadocs'.
export default function DocsRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <SentryUser />
        <RootProvider
          theme={{ defaultTheme: "dark" }}
          search={{ options: { api: "/docs/search" } }}
        >
          <DocsLayout
            tree={source.getPageTree()}
            nav={{ title: "🚀 Hackbot Docs", url: "/docs" }}
            links={[{ text: "← Hackbot", url: "/" }]}
            githubUrl="https://github.com/mozilla/ai-dev"
          >
            {children}
          </DocsLayout>
        </RootProvider>
      </body>
    </html>
  );
}
