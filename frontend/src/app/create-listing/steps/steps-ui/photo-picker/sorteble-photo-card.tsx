import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FC, memo } from "react";
import PhotoCard, { PhotoCardProps } from "./photo-card";

const SortablePhotoCard: FC<PhotoCardProps> = (props) => {
  const {
    isDragging,
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: props.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: transition || undefined,
  };

  return (
    <PhotoCard
      style={style}
      ref={setNodeRef}
      listeners={listeners}
      withOpacity={isDragging}
      {...attributes}
      {...props}
    />
  );
};

export default memo(SortablePhotoCard);
