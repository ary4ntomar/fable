"use client";

import { useState } from "react";
import axios from "axios";
import { LogOut, ShieldQuestionMarkIcon } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";


export function Logout() {
  const [open, setOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setError("");

    try {
      const apiURL =  process.env.NEXT_PUBLIC_API_URL;
      await axios.post(`${apiURL}/api/v1/logout`, null, {
        withCredentials: true,
      });

      setOpen(false);
      window.location.replace("/");
    } catch {
      setError("Couldn’t log out. Please try again.");
      setIsLoggingOut(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            className="w-full justify-start gap-2.5 rounded-lg border-border bg-background px-3.5 py-2.5 text-sm font-medium text-foreground transition hover:border-accent/60 hover:bg-surface hover:text-accent"
          >
            <LogOut className="size-4 text-accent" />
            <span>Logout</span>
          </Button>
        }
      />

      <AlertDialogContent
        size="sm"
        className="gap-0 overflow-hidden rounded-2xl border-border bg-surface p-0 text-foreground sm:max-w-sm"
      >
        <div className="flex flex-col items-center justify-center gap-2.5 p-7 text-center">
          <AlertDialogMedia className="flex size-12 items-center justify-center rounded-full border border-border bg-background text-accent">
            <ShieldQuestionMarkIcon className="size-6" />
          </AlertDialogMedia>

          <AlertDialogTitle className="text-base font-semibold text-foreground">
            Are you sure?
          </AlertDialogTitle>

          <AlertDialogDescription className="p-0 text-xs leading-relaxed text-muted-foreground">
            You can always log in later to your account.
          </AlertDialogDescription>

          {error && (
            <p
              role="alert"
              className="mt-1 text-xs font-medium text-red-400"
            >
              {error}
            </p>
          )}
        </div>

        <AlertDialogFooter className="grid flex-none grid-cols-2 gap-0 divide-x divide-border border-t border-border bg-background/60 pt-0">
          <AlertDialogCancel
            variant="ghost"
            disabled={isLoggingOut}
            className="h-12 flex-1 rounded-none border-0 p-0 text-sm font-medium text-muted-foreground transition hover:bg-surface hover:text-foreground"
          >
            No
          </AlertDialogCancel>

          <AlertDialogAction
            variant="ghost"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="h-12 flex-1 rounded-none border-0 p-0 text-sm font-semibold text-accent transition hover:bg-surface hover:text-accent"
          >
            {isLoggingOut ? "Logging out…" : "Yes, Logout"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}