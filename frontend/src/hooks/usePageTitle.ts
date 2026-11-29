import { useEffect } from "react";

// Sets the browser tab title for the current screen. Titles are fixed per
// page, never built from family member data, so nothing private leaks into
// tab lists, history or bookmarks.
export const usePageTitle = (title: string): void => {
  useEffect(() => {
    document.title = title;
  }, [title]);
};
