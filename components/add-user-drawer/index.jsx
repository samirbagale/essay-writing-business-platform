import { X } from 'lucide-react';
import { Button } from '../ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '../ui/sheet';

const AddUserDrawer = ({
  children,
  description,
  onOpen,
  onOpenChange,
  title,
  direction,
  open,
}) => {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>{onOpen}</SheetTrigger>
      <SheetContent
        side={direction}
        className="w-[40%]  px-0 py-4 overflow-y-scroll">
        <SheetTitle>{title}</SheetTitle>

        {description && <SheetDescription>{description}</SheetDescription>}
        {children}
      </SheetContent>
    </Sheet>
  );
};

export default AddUserDrawer;
