import { LoadingElement } from "@/components/ui/loading";

export default function Loading(): React.ReactElement {
  return (
    <div className="flex items-center justify-center h-screen w-full">
      <LoadingElement />
    </div>
  );
}
