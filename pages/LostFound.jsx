import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import EmptyState from "../components/EmptyState.jsx";
import LostFoundCard from "../components/LostFoundCard.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { useApp } from "../context/AppContext.jsx";

const emptyForm = {
  itemName: "",
  type: "Lost",
  location: "",
  date: "2026-05-14",
  contact: "",
  description: "",
};

export default function LostFound() {
  const {
    addLostFoundItem,
    deleteLostFoundItem,
    lostFoundItems,
    updateLostFoundStatus,
  } = useApp();
  const [form, setForm] = useState(emptyForm);
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const visibleItems = useMemo(() => {
    return lostFoundItems.filter((item) => {
      const matchesQuery = `${item.itemName} ${item.location} ${item.description}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesType = typeFilter === "All" || item.type === typeFilter;
      return matchesQuery && matchesType;
    });
  }, [lostFoundItems, query, typeFilter]);

  function handleSubmit(event) {
    event.preventDefault();
    if (
      !form.itemName.trim() ||
      !form.location.trim() ||
      !form.contact.trim() ||
      !form.description.trim()
    ) {
      return;
    }
    addLostFoundItem(form);
    setForm(emptyForm);
  }

  return (
    <div className="page-stack">
      <SectionHeader eyebrow="Campus support" title="Lost and Found" />
      <section className="split-layout">
        <form className="form-panel" onSubmit={handleSubmit}>
          <h2>Post Item</h2>
          <label>
            Item Name
            <input
              value={form.itemName}
              onChange={(event) => setForm({ ...form, itemName: event.target.value })}
              placeholder="Black Water Bottle"
            />
          </label>
          <label>
            Type
            <select
              value={form.type}
              onChange={(event) => setForm({ ...form, type: event.target.value })}
            >
              <option>Lost</option>
              <option>Found</option>
            </select>
          </label>
          <label>
            Location
            <input
              value={form.location}
              onChange={(event) => setForm({ ...form, location: event.target.value })}
              placeholder="C Block Lab"
            />
          </label>
          <label>
            Date
            <input
              type="date"
              value={form.date}
              onChange={(event) => setForm({ ...form, date: event.target.value })}
            />
          </label>
          <label>
            Contact
            <input
              value={form.contact}
              onChange={(event) => setForm({ ...form, contact: event.target.value })}
              placeholder="9876543210"
            />
          </label>
          <label>
            Description
            <textarea
              value={form.description}
              onChange={(event) =>
                setForm({ ...form, description: event.target.value })
              }
              placeholder="Add color, brand, and where it was last seen"
            />
          </label>
          <button className="primary-button" type="submit">
            Post Item
          </button>
        </form>

        <div className="panel wide-panel">
          <div className="toolbar">
            <label className="search-box">
              <Search size={18} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search items"
              />
            </label>
            <div className="segmented-control">
              {["All", "Lost", "Found"].map((item) => (
                <button
                  className={typeFilter === item ? "active" : ""}
                  key={item}
                  type="button"
                  onClick={() => setTypeFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="card-grid slim">
            {visibleItems.length ? (
              visibleItems.map((item) => (
                <LostFoundCard
                  item={item}
                  key={item.id}
                  onDelete={() => deleteLostFoundItem(item.id)}
                  onStatusChange={(status) => updateLostFoundStatus(item.id, status)}
                />
              ))
            ) : (
              <EmptyState title="No items found" message="Try another search or type." />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
