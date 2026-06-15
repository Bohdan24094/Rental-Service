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

import { arrayMove, SortableContext, useSortable } from "@dnd-kit/sortable";
import { FC, useCallback, useState } from "react";
import { CSS } from "@dnd-kit/utilities";
import { restrictToParentElement } from "@dnd-kit/modifiers";
import { ChevronsUpDown, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SortableItemProps {
  id: string;
  title: string;
  index: number;
}
export const SortableItem: FC<SortableItemProps> = ({ id, title, index }) => {
  const { setNodeRef, listeners, transform, transition } = useSortable({ id });

  const styles = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  return (
    <div
      style={styles}
      ref={setNodeRef}
      className="flex items-center justify-between rounded-lg bg-button px-[10px] py-2 md:h-[33px] lg:h-[37px]"
    >
      <div className="flex items-center gap-2">
        <span className="md:text-sm lg:text-base">{index}.</span>
        <span className="font-[400] md:text-xs lg:text-sm">{title}</span>
      </div>
      <div className="flex gap-2 *:cursor-pointer *:transition-all">
        <Trash2 size={18} className="text-wrong hover:text-wrong-background" />
        <ChevronsUpDown
          size={18}
          {...listeners}
          className="text-primary hover:text-primary-background"
        />
      </div>
    </div>
  );
};

export default function GoalsDnd() {
  const [items, setItems] = useState([
    { id: "1", title: "Travel to 5 new countries" },
    { id: "2", title: "Buy a car" },
    { id: "3", title: "Start your own family" },
  ]);

  const [activeId, setActiveId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(MouseSensor), useSensor(TouchSensor));

  function dragEndEvent(e: DragEndEvent) {
    const { over, active } = e;
    setItems((items) => {
      const oldIndex = items.findIndex((item) => item.id === active.id);
      const newIndex = items.findIndex((item) => item.id === over!.id);
      return arrayMove(items, oldIndex, newIndex);
    });
  }

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  }, []);

  return (
    <DndContext
      sensors={sensors}
      onDragEnd={dragEndEvent}
      modifiers={[restrictToParentElement]}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
    >
      <SortableContext items={items}>
        {items.map(({ id, title }, index) => (
          <SortableItem
            key={id}
            id={id.toString()}
            title={title}
            index={index + 1}
          />
        ))}
      </SortableContext>

      <DragOverlay
        adjustScale
        key={"DragOverlay"}
        wrapperElement="div"
        modifiers={[restrictToParentElement]}
        style={{ transformOrigin: "0 0" }}
      >
        {activeId && (
          <SortableItem
            id={activeId}
            key={activeId}
            index={items.findIndex((item) => item.id === activeId) + 1}
            title={items.find((item) => item.id === activeId)?.title || ""}
          />
        )}
      </DragOverlay>

      <Button className="absolute -bottom-2 flex w-full translate-y-full items-center justify-center gap-2 rounded-lg bg-button px-[10px] py-2 font-[400] text-black transition-all hover:bg-button hover:brightness-95 md:h-[33px] lg:h-[37px]">
        <Plus size={18} />
        <span className="md:text-xs lg:text-sm">Add a goal</span>
      </Button>
    </DndContext>
  );
}
