import ListningCard from "@/components/app-ui/common/listning/listning-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function SearchListBoard() {
  return (
    <div className="flex h-fit grow flex-col gap-6">
      <div className="sticky top-0 z-10 flex items-center justify-between rounded-3xl bg-white p-6 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05),_0px_62px_62px_0px_rgba(0,_0,_0,_0.04),_0px_139px_83px_0px_rgba(0,_0,_0,_0.03),0_-60px_12px_50px_#f5f5f5]">
        <p className="flex flex-col">
          <b className="font-[600] text-secondary md:text-base lg:text-lg">
            54 234 Apartment
          </b>
          <span className="text-xs text-muted-text">found in Tel Aviv</span>
        </p>

        <div className="*:rounded-full *:text-[14px] *:font-[500]">
          <Button
            className={cn(
              "bg-white text-primary shadow-[0px_0px_1px_0px_rgba(0,_0,_0,_0.1),_0px_2px_2px_0px_rgba(0,_0,_0,_0.09),_0px_4px_2px_0px_rgba(0,_0,_0,_0.05)] hover:!bg-white",
            )}
          >
            Most Viewed
          </Button>
          <Button className="bg-transparent text-secondary underline-offset-2">
            Newest
          </Button>
          <Button className="bg-transparent text-secondary">
            Daily Rental
          </Button>
        </div>
      </div>

      <section>
        <div className="grid grid-cols-1 gap-6 pb-2 mdl:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 12 }).map((_, index) => (
            <ListningCard key={`listning-card-${index}`} />
          ))}
        </div>
      </section>
    </div>
  );
}
