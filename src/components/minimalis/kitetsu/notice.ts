"use client";

import { createContext } from "react";

export const NoticeContext = createContext<(message: string) => void>(() => {});
