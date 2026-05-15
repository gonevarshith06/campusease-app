import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import EmptyState from "../components/EmptyState.jsx";
import NoticeCard from "../components/NoticeCard.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { useApp } from "../context/AppContext.jsx";
import { noticeCategories } from "../utils/helpers.jsx";

export default function Notices() {
  const {
    markNoticeRead,
    notices,
    pinnedNoticeIds,
    readNoticeIds,
    togglePinnedNotice,
  } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const timer = window.setTimeout(() => setStatus("success"), 300);
    return () => window.clearTimeout(timer);
  }, []);

  const visibleNotices = useMemo(() => {
    return [...notices]
      .sort((a, b) => {
        const aPinned = pinnedNoticeIds.includes(a.id);
        const bPinned = pinnedNoticeIds.includes(b.id);
        if (aPinned !== bPinned) return aPinned ? -1 : 1;
        return new Date(b.date) - new Date(a.date);
      })
      .filter((notice) => {
        const matchesQuery = `${notice.title} ${notice.description}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesCategory = category === "All" || notice.category === category;
        return matchesQuery && matchesCategory;
      });
  }, [category, notices, pinnedNoticeIds, query]);

  return (
    <div className="page-stack">
      <SectionHeader eyebrow="Official updates" title="Notice Board" />
      <div className="toolbar">
        <label className="search-box">
          <Search size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search notices"
          />
        </label>
        <select
          aria-label="Notice category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {noticeCategories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      {status === "loading" ? (
        <div className="loading-panel">Loading notices...</div>
      ) : visibleNotices.length ? (
        <div className="card-grid">
          {visibleNotices.map((notice) => (
            <NoticeCard
              isPinned={pinnedNoticeIds.includes(notice.id)}
              isRead={readNoticeIds.includes(notice.id)}
              key={notice.id}
              notice={notice}
              onMarkRead={() => markNoticeRead(notice.id)}
              onTogglePin={() => togglePinnedNotice(notice.id)}
            />
          ))}
        </div>
      ) : (
        <EmptyState title="No notices found" message="Try another category or search term." />
      )}
    </div>
  );
}
