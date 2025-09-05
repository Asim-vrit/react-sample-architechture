import { useContext } from "react";
import { HomeContext } from "./Contexts";

export function useHomeContext() {
  return useContext(HomeContext);
}
