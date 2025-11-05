"use client";
import { useQuery } from "@tanstack/react-query";
import { userService } from "../services/userService";
import type { User } from "../types/user.types";

export function useUsers() {
  const query = useQuery<User[], Error>({
    queryKey: ["users"],
    queryFn: () => userService.list(),
  });
  return query;
}