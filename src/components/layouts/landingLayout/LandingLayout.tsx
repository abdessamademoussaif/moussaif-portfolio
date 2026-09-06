'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';

import SideBar from './SideBar';
import Drawer from './Drawer';
import Logo from './Logo';

const LandingLayout = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative min-h-svh">
      <SideBar />
      <Drawer open={open} setOpen={setOpen} />

      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-background/80 px-5 backdrop-blur-md lg:hidden">
        <Logo />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
          <Menu className="size-5" aria-hidden="true" />
        </button>
      </header>

      {children}
    </div>
  );
};

export default LandingLayout;
