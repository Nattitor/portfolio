"use client";

import { useEffect } from "react";

export function ConsoleEasterEgg() {
  useEffect(() => {
    const nattitorAscii = `
  _   _       _   _   _ _             
 | \\ | |     | | | | (_) |            
 |  \\| | __ _| |_| |_ _| |_ ___  _ __ 
 | . \` |/ _\` | __| __| | __/ _ \\| '__|
 | |\\  | (_| | |_| |_| | || (_) | |   
 \\_| \\_/\\__,_|\\__|\\__|_|\\__\\___/|_|   
`;

    console.log(
      `%c${nattitorAscii}%c\nLooking under the hood? I respect that.\nFreddy Guerra (@Nattitor) — Web Developer\n%c> github.com/Nattitor\n%cα Lyrae (Vega) · ε Lyrae (double) · Like a shooting star.`,
      "color: #3865a1; font-weight: bold; font-family: monospace;",
      "color: #535b6b; font-family: sans-serif; font-size: 13px;",
      "color: #c8a45e; font-family: monospace; font-size: 13px; margin-top: 8px; display: block;",
      "color: #7aa0cf; font-family: monospace; font-size: 13px; display: block; margin-top: 6px;"
    );
  }, []);

  return null;
}
