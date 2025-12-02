import React from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductFormValues } from "../_schemas/productSchema";

interface StatusCardProps {
  control: Control<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
}

export const StatusCard = React.memo(({ control, errors }: StatusCardProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Status */}
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-muted-foreground" />
                      Draft
                    </div>
                  </SelectItem>
                  <SelectItem value="active">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-success" />
                      Active
                    </div>
                  </SelectItem>
                  <SelectItem value="archived">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-destructive" />
                      Archived
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.status && (
            <p className="text-sm text-destructive">{errors.status.message}</p>
          )}
        </div>

        {/* Status Description */}
        <div className="text-xs text-muted-foreground space-y-1">
          <p>
            <strong>Draft:</strong> Product is not visible to customers
          </p>
          <p>
            <strong>Active:</strong> Product is live and available for purchase
          </p>
          <p>
            <strong>Archived:</strong> Product is hidden but data is preserved
          </p>
        </div>
      </CardContent>
    </Card>
  );
});

StatusCard.displayName = "StatusCard";
