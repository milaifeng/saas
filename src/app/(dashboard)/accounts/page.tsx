"use client";
import {
  CardHeader,
  Card,
  CardTitle,
  Button,
  CardContent,
  Skeleton,
} from "@/components/ui";
import { useNewAccount } from "@/features/accounts/hooks/useNewAccount";
import { useGetAccounts } from "@/features/accounts/api/useGetAccounts";
import { useBulkDeleteAccounts } from "@/features/accounts/api/useBulkDeleteAccounts";
import { Loader2, Plus } from "lucide-react";
import { columns } from "./columns";
import { DataTable } from "@/components/headers/dataTable";

const AccountsPage = () => {
  const newAccount = useNewAccount();
  const accountQuery = useGetAccounts();
  const deleteAccounts = useBulkDeleteAccounts();
  const account = accountQuery.data || [];

  const isDisabled = accountQuery.isLoading || deleteAccounts.isPending;

  if (accountQuery.isLoading) {
    return (
      <div className="max-w-7xl mx-auto w-full pb-10 -mt-24">
        <Card className="border-none drop-shadow-sm">
          <CardHeader>
            <Skeleton className="h-8 w-48" />
          </CardHeader>
          <CardContent>
            <div className="h-[500px] w-full flex items-center justify-center">
              <Loader2 className="size-8 text-slate-300 animate-spin" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full pb-10 -mt-24">
      <Card className="border-none drop-shadow-sm">
        <CardHeader className="gap-y-2 lg:grid-cols-2 ">
          <CardTitle className="text-xl line-clamp-1 ">AccountsPage</CardTitle>
          <Button
            onClick={newAccount.onOpen}
            size="sm"
            className="lg:col-start-2 lg:justify-self-end"
          >
            <Plus className="size-4 mr-2" />
            Add new
          </Button>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={account}
            filterKey="name"
            onDelete={(row) => {
              const ids = row.map((r) => r.original.id);
              deleteAccounts.mutate({ ids });
            }}
            disabled={isDisabled}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default AccountsPage;
