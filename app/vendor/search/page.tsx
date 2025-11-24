import { Suspense } from "react";
import GlobalSearch from "./_components/SearchComponent";

const page = () => {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <GlobalSearch />
    </Suspense>
  );
};

export default page;
