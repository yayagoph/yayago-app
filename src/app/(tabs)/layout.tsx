import { TabBar, TopNav } from "@/components/TabBar";

export default function TabsLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <TopNav />
      <div className="frame-wide pb-28 lg:px-3 lg:pb-12">{children}</div>
      <TabBar />
    </>
  );
}
