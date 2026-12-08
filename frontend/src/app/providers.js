"use client";

import { store } from "@/toolkit/store/strore";
import { Provider } from "react-redux";


export function Providers({ children }) {
  return <Provider store={store}>{children}</Provider>;
}
