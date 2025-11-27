import { LocationTabs } from "./_components/LocationTabs";

export default function LocationPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Location Management
        </h1>
        <p className="text-muted-foreground">
          Manage provinces, districts, and cities.
        </p>
      </div>
      <LocationTabs />
    </div>
  );
}
