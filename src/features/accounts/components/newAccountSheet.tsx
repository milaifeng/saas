import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui";
import { useNewAccount } from "../hooks/useNewAccount";
import { AccountForm } from "./accountForm";

import { InsertAccountSchema } from "@/db/schema";
import { z } from "zod";
import { useCreateAccount } from "../api/useCreateAccount";

const fromSchema = InsertAccountSchema.pick({
  name: true,
});

type FormValues = z.input<typeof fromSchema>;

export const NewAccountSheet = () => {
  const { isOpen, onClose } = useNewAccount();

  const mutation = useCreateAccount();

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
          <SheetTitle>New Account</SheetTitle>
          <SheetDescription>
            Create a new account to get started.
          </SheetDescription>
        </SheetHeader>
        <div className="px-4">
          <AccountForm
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
