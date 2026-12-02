export default function StatsCards({ stats }) {
    const items = [
      { label: 'Toplam', value: stats?.total ?? 0 },
      { label: 'Başvuruldu', value: stats?.byStatus.applied ?? 0 },
      { label: 'Mülakat', value: stats?.byStatus.interview ?? 0 },
      { label: 'Teklif', value: stats?.byStatus.offer ?? 0 },
    ];
  
    return (
      <div className="stats">
        {items.map((item) => (
          <div key={item.label} className="stat">
            <div className="num">{item.value}</div>
            <div className="label">{item.label}</div>
          </div>
        ))}
      </div>
    );
  }