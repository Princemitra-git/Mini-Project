import { FiBriefcase, FiMoreHorizontal } from "react-icons/fi";

const departmentColors = {
  Engineering: "#58a78a",
  Design: "#8b7cf6",
  Product: "#eaa456",
  Marketing: "#e88270",
  People: "#6299dc",
  Operations: "#58a5b7",
  Finance: "#bd78ad",
  Sales: "#d19850",
};

export default function EmployeeRow({ person, selected, onSelect, onOpen }) {
  const initials = person.name
    .split(" ")
    .map((part) => part[0])
    .join("");
  return (
    <tr onClick={() => onOpen(person)}>
      <td className="check-cell" onClick={(event) => event.stopPropagation()}>
        <input
          type="checkbox"
          aria-label={`Select ${person.name}`}
          checked={selected}
          onChange={() => onSelect(person.id)}
        />
      </td>
      <td>
        <div className="person-cell">
          <div className="avatar" style={{ background: person.color }}>
            {person.avatar ? (
              <img
                src={person.avatar}
                alt=""
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            ) : (
              initials
            )}
          </div>
          <div>
            <b>{person.name}</b>
            <small>{person.email}</small>
          </div>
        </div>
      </td>
      <td>
        <span className="role-name">{person.role}</span>
      </td>
      <td>
        <span className="department-cell">
          <i
            style={{
              background: departmentColors[person.department] || "#aaa",
            }}
          />
          {person.department}
        </span>
      </td>
      <td>
        <span className="location">
          <FiBriefcase />
          {person.location}
        </span>
      </td>
      <td>
        <span
          className={`status ${person.status === "Active" ? "active-status" : "leave-status"}`}
        >
          <i />
          {person.status}
        </span>
      </td>
      <td>
        <button
          className="row-more"
          aria-label={`More about ${person.name}`}
          onClick={(event) => {
            event.stopPropagation();
            onOpen(person);
          }}
        >
          <FiMoreHorizontal />
        </button>
      </td>
    </tr>
  );
}
