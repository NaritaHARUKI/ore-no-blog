"use client";

import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import SearchProvider from "./SearchProvider";
import SearchDialog from "./SearchDialog";

export default function LayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <SearchProvider open={searchOpen} onOpenChange={setSearchOpen}>
      <div className="shell">
        <Header onSearchOpen={() => setSearchOpen(true)} />
        <main className="main">{children}</main>
        <Footer />
      </div>
      <SearchDialog />
      <style jsx>{`
        .shell {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        .main {
          max-width: 64rem;
          width: 100%;
          margin: 0 auto;
          flex: 1;
          padding: 2rem 1.5rem;
        }
      `}</style>
    </SearchProvider>
  );
}
