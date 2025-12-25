import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui";
import { useOpenAccount } from "@/features/accounts/hooks/useOpenAccount";
import { useGetAccount } from "@/features/accounts/api/useGetAccount";
import { AccountForm } from "@/features/accounts/components/accountForm";
import { useEditAccount } from "@/features/accounts/api/useEditAccount";
import { useDeleteAccount } from "@/features/accounts/api/useDeleteAccount";

import { InsertAccountSchema } from "@/db/schema";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { Suspense } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useConfirm } from "@/hooks/useConfirm";

const fromSchema = InsertAccountSchema.pick({
  name: true,
});

type FormValues = z.input<typeof fromSchema>;

export const EditAccountSheet = () => {
  const { isOpen, onClose, id } = useOpenAccount();
  const [ConfirmDialog, confirm] = useConfirm(
    "Are you sure?",
    "You are about to delete this account"
  );
  const queryClient = useQueryClient();
  const accountQuery = useGetAccount(id);
  const editMutation = useEditAccount(id);
  const deleteMutation = useDeleteAccount(id);

  const isPending = editMutation.isPending || deleteMutation.isPending;
  const isLoading = accountQuery.isLoading;

  const onSubmit = (values: FormValues) => {
    editMutation.mutate(values, {
      onSuccess: () => {
        onClose();
        queryClient.invalidateQueries({ queryKey: ["account", { id }] });
      },
    });
  };

  const onDelete = async () => {
    const ok = await confirm();
    if (ok) {
      deleteMutation.mutate(undefined, {
        onSuccess: () => {
          onClose();
        },
      });
    }
  };

  const defaultValues = accountQuery.data
    ? {
        name: accountQuery.data.name,
      }
    : {
        name: "",
      };

  return (
    <>
      <ConfirmDialog />
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent className="space-y-4">
          <SheetHeader className="mt-2">
            <SheetTitle>Edit Account</SheetTitle>
            <SheetDescription>Edit an existing account.</SheetDescription>
          </SheetHeader>
          {isLoading ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="size-4 text-muted-foreground animate-spin" />
            </div>
          ) : (
            <Suspense
              fallback={
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="size-4 text-muted-foreground animate-spin" />
                </div>
              }
            >
              <div className="px-4">
                <AccountForm
                  id={id}
                  onSubmit={onSubmit}
                  disabled={isPending}
                  defaultValues={defaultValues}
                  onDelete={onDelete}
                />
              </div>
            </Suspense>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
};
