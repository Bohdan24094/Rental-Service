import {
  closestCenter,
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { restrictToWindowEdges } from "@dnd-kit/modifiers";
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext,
} from "@dnd-kit/sortable";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PhotoCard from "./photo-card";
import SortablePhotoCard from "./sorteble-photo-card";
import { cn } from "@/lib/utils";
import useMountEffect from "@/lib/hooks/useMountEffect";

export type FileListProps = {
  id: string;
  file: File | undefined;
}[];

export default function PhotosDragAndDrop({
  error,
  onChange,
  defaultList,
}: {
  error: boolean;
  defaultList?: File[];
  onChange?: (list: FileListProps) => void;
}) {
  const [fileList, setFileList] = useState<FileListProps>(
    Array.from({ length: 5 }).map((_, index) => ({
      id: index.toString(),
      file: undefined,
    })),
  );

  const mount = useRef(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(MouseSensor), useSensor(TouchSensor));

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  }, []);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      setFileList((files) => {
        const oldIndex = files.findIndex((file) => file.id === active.id);
        const newIndex = files.findIndex((file) => file.id === over!.id);

        const swapArray = arrayMove(files, oldIndex, newIndex);

        return [
          ...swapArray.filter((item) => Boolean(item.file)),
          ...swapArray.filter((item) => !Boolean(item.file)),
        ];
      });
    }
  }, []);

  const UpdateFileList = (new_file: File | undefined, id: string) => {
    setFileList((files) => {
      files.splice(
        files.findIndex((file) => file.id === id),
        1,
        {
          id: id,
          file: new_file,
        },
      );

      return [
        ...files.filter((item) => Boolean(item.file)),
        ...files.filter((item) => !Boolean(item.file)),
      ];
    });
  };

  const isLast = (id: string) => {
    if (!Boolean(fileList[fileList.findIndex((file) => file.id === id) - 1]))
      return true;
    else
      return Boolean(
        fileList[fileList.findIndex((file) => file.id === id) - 1]?.file,
      );
  };

  const isFirst = (id: string) => fileList[0].id === id;

  useEffect(() => onChange && onChange(fileList), [fileList]);
  useEffect(() => {
    if (defaultList?.length && !mount.current) {
      defaultList.forEach((file, index) =>
        UpdateFileList(file, index.toString()),
      );
      mount.current = true;
    }
  }, [defaultList]);

  return (
    <DndContext
      key={"DndContext"}
      sensors={sensors}
      onDragEnd={handleDragEnd}
      onDragStart={handleDragStart}
      collisionDetection={closestCenter}
      modifiers={[restrictToWindowEdges]}
    >
      <SortableContext
        items={fileList}
        key={"SortableContext"}
        strategy={rectSortingStrategy}
      >
        <section
          key={"SortableContext-section"}
          className={cn(
            "flex cursor-default gap-2",
            error &&
              "*:bg-red-100 *:*:stroke-red-600 *:shadow-red-300 *:transition-all",
          )}
        >
          {fileList.map(({ id, file }) => (
            <SortablePhotoCard
              id={id}
              isLast={isLast}
              isFirst={isFirst}
              UpdateFileList={UpdateFileList}
              key={`sortable-photo-card-${id}`}
              url={
                Boolean(file) ? URL.createObjectURL(file as Blob) : undefined
              }
            />
          ))}
        </section>
      </SortableContext>

      <DragOverlay
        adjustScale
        key={"DragOverlay"}
        wrapperElement="div"
        modifiers={[restrictToWindowEdges]}
        style={{ transformOrigin: "0 0" }}
      >
        {activeId ? (
          <PhotoCard
            id={activeId}
            isFirst={isFirst}
            key={`sortable-photo-card-${activeId}`}
            url={
              Boolean(
                fileList[fileList.findIndex((file) => file.id === activeId)]
                  .file,
              )
                ? URL.createObjectURL(
                    fileList[fileList.findIndex((file) => file.id === activeId)]
                      .file as Blob,
                  )
                : undefined
            }
            isDragging
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
