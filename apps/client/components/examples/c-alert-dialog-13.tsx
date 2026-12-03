"use client"

import { useState } from "react"
import axios from "axios"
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
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { ShieldQuestionMarkIcon } from "lucide-react"

export function Logout() {
  const [open, setOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [error, setError] = useState("")

  async function handleLogout() {
    if (isLoggingOut) return

    setIsLoggingOut(true)
    setError("")

    try {
      const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"
      await axios.post(`${apiURL}/api/v1/logout`, null, {
        withCredentials: true,
      })

      setOpen(false)
      window.location.replace("/")
    } catch {
      setError("Couldn’t log out. Please try again.")
      setIsLoggingOut(false)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger render={<Button variant="outline">Logout</Button>} />
      <AlertDialogContent
        size="sm"
        className="gap-0 overflow-hidden p-0 sm:max-w-sm"
      >
        <div className="flex flex-col items-center justify-center gap-2 p-8">
          <AlertDialogMedia className="rounded-full size-12 bg-violet-50 text-violet-500 dark:bg-violet-950 dark:text-violet-400">
            <ShieldQuestionMarkIcon className="size-6" />
          </AlertDialogMedia>
          <AlertDialogTitle className="text-center text-base font-semibold">
            Are you sure?
          </AlertDialogTitle>
          <AlertDialogDescription className="p-0 text-center text-sm font-medium">
            You can always log in later to your account.
          </AlertDialogDescription>
          {error && (
            <p role="alert" className="mt-2 text-center text-sm text-destructive">
              {error}
            </p>
          )}
        </div>

        <AlertDialogFooter className="grid flex-none grid-cols-2 gap-0 divide-x border-t pt-0">
          <AlertDialogCancel
            variant="ghost"
            disabled={isLoggingOut}
            className="border-border h-12 flex-1 rounded-none border-0 border-r p-0"
          >
            No
          </AlertDialogCancel>
          <AlertDialogAction
            variant="ghost"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="h-12 flex-1 rounded-none border-0 p-0"
          >
            {isLoggingOut ? "Logging out…" : "Yes, Logout"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
