

const PackingList = ({ items, onToggle }) => {
  if (!items || items.length === 0) {
    return <div className="text-gray">No packing items yet.</div>;
  }

  return (
    <div className="packing-grid">
      {items.map((item, idx) => (
        <div key={idx} className="packing-item" onClick={() => onToggle(idx)}>
          <input type="checkbox" checked={item.isPacked || false} readOnly />
          <span className={item.isPacked ? 'packed' : 'unpacked'}>{item.item}</span>
          <span className="category">{item.category || 'Other'}</span>
        </div>
      ))}
    </div>
  );
};

export default PackingList;