import { createContext, useContext, useState } from "react";

const EMPTY = {
  lots: [],
  orders: [],
  temps: [],
  gates: [],
  waste: [],
  qc: [],
  feed: [],
};
const RecordsContext = createContext();
export const useRecords = () => useContext(RecordsContext);

export function RecordsProvider({ children }) {
  const [records, setRecords] = useState(EMPTY);
  const add = (key, item) =>
    setRecords((r) => ({
      ...r,
      [key]: [{ ...item, id: r[key].length + 1 }, ...r[key]],
    }));
  return (
    <RecordsContext.Provider value={{ records, add }}>
      {children}
    </RecordsContext.Provider>
  );
}

export function ChatRow({ cells }) {
  return (
    <tr className="cx-new">
      {cells.map((c, i) => (
        <td key={i} className="mono">
          {Array.isArray(c) ? (
            <span className={`chip chip-${c[1]}`}>{c[0]}</span>
          ) : (
            c
          )}
        </td>
      ))}
    </tr>
  );
}
