import { PuffLoader } from "react-spinners";

export default function Loading() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <PuffLoader size={200} color="#088bf7" /> {/* --primary color*/}
    </div>
  );
}
