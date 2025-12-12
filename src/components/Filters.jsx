function Filters({ filters, setFilters }) {
  return (
    <div className="flex flex-wrap gap-3 px-4 py-3 bg-white border-b">
      
      {/* Priority Filter */}
      <select
        className="border px-2 py-1 text-sm rounded"
        value={filters.priority}
        onChange={(e) =>
          setFilters({ ...filters, priority: e.target.value })
        }
      >
        <option value="">All Priority</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      {/* Status Filter */}
      <select
        className="border px-2 py-1 text-sm"
        value={filters.status}
        onChange={(e) =>
          setFilters({ ...filters, status: e.target.value })
        }
      >
        <option value="">All Status</option>
        <option value="To-Do">To-Do</option>
        <option value="In-Progress">In-Progress</option>
        <option value="Completed">Completed</option>
      </select>

      {/* Sort */}
      <select
        className="border px-2 py-1 text-sm"
        value={filters.sort}
        onChange={(e) =>
          setFilters({ ...filters, sort: e.target.value })
        }
      >
        <option value="">No Sorting</option>
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="due">Closest Due Date</option>
      </select>
    </div>
  );
}

export default Filters;
