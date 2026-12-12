import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/core/store/rootStore";

export function useAppDispatch(): AppDispatch {
  return useDispatch<AppDispatch>();
}

export function useAppSelector<Selected>(selector: (state: RootState) => Selected): Selected {
  return useSelector(selector);
}
