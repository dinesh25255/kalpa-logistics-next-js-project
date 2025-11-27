"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProvinceTable } from "./ProvinceTable";
import { DistrictTable } from "./DistrictTable";
import { CityTable } from "./CityTable";

export function LocationTabs() {
  return (
    <Tabs defaultValue="province" className="w-full">
      <TabsList className="grid w-full grid-cols-3 max-w-[400px]">
        <TabsTrigger value="province">Provinces</TabsTrigger>
        <TabsTrigger value="district">Districts</TabsTrigger>
        <TabsTrigger value="city">Cities</TabsTrigger>
      </TabsList>
      <TabsContent value="province" className="mt-6">
        <ProvinceTable />
      </TabsContent>
      <TabsContent value="district" className="mt-6">
        <DistrictTable />
      </TabsContent>
      <TabsContent value="city" className="mt-6">
        <CityTable />
      </TabsContent>
    </Tabs>
  );
}
