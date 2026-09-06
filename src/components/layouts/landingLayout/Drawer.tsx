'use client';

import {
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  Drawer as UIDrawer,
} from '@/components/ui';
import SideBarContent from './SideBarContent';

interface DrawerProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const Drawer = ({ open, setOpen }: DrawerProps) => {
  return (
    <UIDrawer open={open} onOpenChange={setOpen} direction="left">
      <DrawerContent
        id="mobile-navigation"
        className="fixed inset-y-0 left-0 h-dvh w-[min(20rem,85vw)] rounded-none border-e border-sidebar-border bg-sidebar text-sidebar-foreground outline-none lg:hidden">
        <DrawerHeader className="sr-only">
          <DrawerTitle>Navigation</DrawerTitle>
          <DrawerDescription>Site sections and links</DrawerDescription>
        </DrawerHeader>
        <div className="h-full overflow-y-auto px-8 py-10">
          <SideBarContent onNavigate={() => setOpen(false)} />
        </div>
      </DrawerContent>
    </UIDrawer>
  );
};

export default Drawer;
