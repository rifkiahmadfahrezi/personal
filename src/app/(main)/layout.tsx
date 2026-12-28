import { BaseLayout } from "@/components/layouts"

export default function Layout({
   children,
   modal
}: {
   children: React.ReactNode;
   modal: React.ReactNode;
}) {
   return (
      <>
         <BaseLayout>{children}</BaseLayout>
         {modal}
      </>
   )
}
