import SideBarContent from './SideBarContent';

const SideBar = () => {
  return (
    <aside className="fixed inset-y-0 start-0 z-40 hidden w-72 flex-col border-e border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex">
      <div className="h-full overflow-y-auto px-8 py-10">
        <SideBarContent />
      </div>
    </aside>
  );
};

export default SideBar;
