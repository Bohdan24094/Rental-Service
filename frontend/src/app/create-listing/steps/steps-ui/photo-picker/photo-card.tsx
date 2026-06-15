import { cn } from "@/lib/utils";
import { SyntheticListenerMap } from "@dnd-kit/core/dist/hooks/utilities";
import { Eye, Grab, Hand, ImagePlus, Trash2 } from "lucide-react";
import { ChangeEvent, forwardRef, HTMLAttributes, memo } from "react";

export type PhotoCardProps = HTMLAttributes<HTMLLabelElement> & {
  id: string;
  url?: string;
  withOpacity?: boolean;
  isDragging?: boolean;
  attributes?: any;
  isLast?: (id: string) => boolean;
  isFirst?: (id: string) => boolean;
  listeners?: SyntheticListenerMap | undefined;
  UpdateFileList?: (new_file: File | undefined, id: string) => void;
};

const PhotoCard = forwardRef<HTMLLabelElement, PhotoCardProps>(
  (
    {
      id,
      url,
      style,
      isLast,
      isFirst,
      listeners,
      isDragging,
      attributes,
      withOpacity,
      UpdateFileList,
      ...props
    },
    ref,
  ) => {
    const handelChange = (event: ChangeEvent<HTMLInputElement>) => {
      event.target.files?.length &&
        UpdateFileList &&
        UpdateFileList(
          event.target.files !== null ? event.target.files[0] : undefined,
          id,
        );
    };

    return (
      <label
        ref={ref}
        {...props}
        style={{
          ...style,
          backgroundImage: `url(${url})`,
          backgroundSize: "cover",
        }}
        key={`photo-lable-${url}`}
        className={cn(
          "relative flex aspect-square w-full cursor-default items-center justify-center rounded-2xl bg-white bg-cover shadow-[0_0_2px_1px] shadow-black/10 transition-all",
          isDragging && "shadow-[0_0_5px_5px]",
          withOpacity && "!z-50 opacity-50",
          Boolean(url) && "cursor-pointer",
          isLast && isLast(id) && "cursor-pointer",
        )}
      >
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handelChange}
          key={`photo-input-${id}`}
          disabled={isLast && !isLast(id)}
        />
        {!Boolean(url) ? (
          isLast &&
          isLast(id) && (
            <ImagePlus
              size={36}
              key={`photo-img-${id}`}
              className="stroke-gray-400 stroke-[1.25]"
            />
          )
        ) : (
          <div
            key={`photo-div-${id}`}
            className="absolute top-0 flex w-full justify-between p-1 *:rounded-full *:bg-black/30 *:stroke-white *:backdrop-blur-sm"
          >
            {!withOpacity ? (
              <>
                <span
                  {...listeners}
                  className={cn(
                    "cursor-grab *:stroke-white *:p-[7px]",
                    isDragging && "cursor-grabbing",
                  )}
                >
                  {isFirst && isFirst(id) ? (
                    <Eye size={34} />
                  ) : isDragging ? (
                    <Grab size={34} />
                  ) : (
                    <Hand size={34} />
                  )}
                </span>

                <Trash2
                  size={34}
                  className="p-[7px]"
                  onClick={(event) => {
                    UpdateFileList && UpdateFileList(undefined, id);
                    event.stopPropagation();
                    event.preventDefault();
                  }}
                />
              </>
            ) : null}
          </div>
        )}
      </label>
    );
  },
);

PhotoCard.displayName = "PhotoCard";
export default memo(PhotoCard);
