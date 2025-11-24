"use client";

import { useEffect } from "react";

const page = () => {
  useEffect(() => {
    window.location.href = "/vendor/dashboard";
  }, []);
  return <div></div>;
};

export default page;
