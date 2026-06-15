export function FavoritesPlaceholder() {
  return (
    <div className="sticky top-0 z-10 flex min-w-[302px] max-w-[302px] grow flex-col rounded-3xl bg-white p-1 shadow-[_0px_15px_34px_0px_rgba(0,_0,_0,_0.05),_0px_62px_62px_0px_rgba(0,_0,_0,_0.04),_0px_139px_83px_0px_rgba(0,_0,_0,_0.03),_0px_246px_99px_0px_rgba(0,_0,_0,_0.01)]">
      <div className="flex h-1/2 flex-col gap-4 p-4">
        <div className="flex h-full w-full items-center justify-center rounded-[16px] bg-[#ECECEC]"></div>
        <div className="flex h-full w-full gap-4 *:h-full *:w-full *:rounded-[16px] *:bg-[#ECECEC]">
          <div></div>
          <div></div>
        </div>
        <div className="flex h-full w-full items-center justify-center rounded-[16px] bg-[#ECECEC]"></div>
      </div>
    </div>
  );
}
