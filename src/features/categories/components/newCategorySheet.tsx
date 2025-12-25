import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui";
import { useNewCategory } from "@/features/categories/hooks/useNewCategory";
import { CategoryForm } from "@/features/categories/components/categoryForm";
import { useCreateCategory } from "@/features/categories/api/useCreateCategory ";

import { InsertCategoriesSchema } from "@/db/schema";
import { z } from "zod";

const fromSchema = InsertCategoriesSchema.pick({
  name: true,
});

type FormValues = z.input<typeof fromSchema>;

export const NewCategorySheet = () => {
  const { isOpen, onClose } = useNewCategory();

  const mutation = useCreateCategory();

  const onSubmit = (values: FormValues) => {
    mutation.mutate(values, {
      onSuccess: () => {
        onClose();
      },
    });
  };
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="space-y-4">
        <SheetHeader className="mt-2">
          <SheetTitle>New Category</SheetTitle>
          <SheetDescription>
            Create a new category to organize your transactions.
          </SheetDescription>
        </SheetHeader>
        <div className="px-4">
          <CategoryForm
            onSubmit={onSubmit}
            disabled={mutation.isPending}
            defaultValues={{
              name: "",
            }}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};
