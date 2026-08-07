import type { ReactNode } from "react";
interface Props {
  children: ReactNode;
}
const MainLayout = ({ children }: Props) => {
  return <main className="subpage-main">{children}</main>;
};

export default MainLayout;
