'use client';

export default function CaseCard({ id, num, type, brand, vertical, metric, value }) {
  const handleClick = (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <a className="ccard" href={`#${id}`} onClick={handleClick}>
      <div className="cc-id">{num} / {type}</div>
      <div className="cc-brand">{brand}</div>
      <div className="cc-vert">{vertical}</div>
      <div className="cc-stat">{metric} <b>{value}</b></div>
    </a>
  );
}
