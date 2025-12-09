import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, FileText, Trash2 } from "lucide-react";

interface DraftDialogProps {
  open: boolean;
  onRestore: () => void;
  onDiscard: () => void;
  onCancel: () => void;
  draftTimestamp?: string;
}

export const DraftDialog = ({
  open,
  onRestore,
  onDiscard,
  onCancel,
  draftTimestamp,
}: DraftDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onCancel()}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-warning" />
            <DialogTitle>Draft Found</DialogTitle>
          </div>
          <DialogDescription className="pt-2">
            We found a saved draft from your previous session.
            {draftTimestamp && (
              <span className="block mt-1 text-xs">
                Last saved: {new Date(draftTimestamp).toDateString()}
              </span>
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <p className="text-sm text-muted-foreground">
            Would you like to restore your draft or start fresh?
          </p>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={onCancel}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={onDiscard}
            className="w-full sm:w-auto"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Discard Draft
          </Button>
          <Button onClick={onRestore} className="w-full sm:w-auto">
            <FileText className="h-4 w-4 mr-2" />
            Restore Draft
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
