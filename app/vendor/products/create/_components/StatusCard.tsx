import React from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ProductFormValues } from "../_schemas/productSchema";

interface StatusCardProps {
  control: Control<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
}

export const StatusCard = React.memo(({ control, errors }: StatusCardProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Save as Draft */}
        <div className="flex items-center justify-between space-x-2">
          <div className="space-y-0.5">
            <Label htmlFor="saveAsDraft">Save as Draft</Label>
            <p className="text-xs text-muted-foreground">
              Product will not be visible to customers
            </p>
          </div>
          <Controller
            name="saveAsDraft"
            control={control}
            render={({ field }) => (
              <Switch
                id="saveAsDraft"
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            )}
          />
        </div>

        {/* Featured Product */}
        <div className="flex items-center justify-between space-x-2">
          <div className="space-y-0.5">
            <Label htmlFor="featured">Featured Product</Label>
            <p className="text-xs text-muted-foreground">
              Show this product in featured sections
            </p>
          </div>
          <Controller
            name="featured"
            control={control}
            render={({ field }) => (
              <Switch
                id="featured"
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            )}
          />
        </div>
      </CardContent>
    </Card>
  );
});

StatusCard.displayName = "StatusCard";
