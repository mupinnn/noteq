import { Button } from "./ui/button";
import { noteTabs } from "../utils";

export function NoteTabs({
  onChangeTab,
  currentTab,
  activeNotesCount,
  archivedNotesCount,
}) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {noteTabs.map((tab) => {
        const isTabActive = currentTab === tab.key;
        return (
          <Button
            key={tab.key}
            onClick={() => onChangeTab(tab.key)}
            variant={isTabActive ? "primary" : "secondary"}
          >
            {isTabActive ? <>&#8226;</> : null} {tab.label}
            <span className="text-sm">
              ({tab.key === "active" ? activeNotesCount : archivedNotesCount})
            </span>
          </Button>
        );
      })}
    </div>
  );
}
