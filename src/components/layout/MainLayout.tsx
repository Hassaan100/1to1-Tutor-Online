import type { ReactNode } from "react";
interface Props {
  children: ReactNode;
}
const MainLayout = ({ children }: Props) => {
  return <main className="max-[768px]:[&_img]:max-w-full max-[768px]:[&_img]:h-auto max-[768px]:[&_svg]:max-w-full max-[768px]:[&_svg]:h-auto max-[768px]:[&_video]:max-w-full max-[768px]:[&_video]:h-auto">{children}</main>;
};

export default MainLayout;
