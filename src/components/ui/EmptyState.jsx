import React from 'react';

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="empty-state">
      {Icon && <Icon size={34} />}
      <h3>{title}</h3>
      {description && <p className="small">{description}</p>}
      {action && <div style={{ marginTop: 10 }}>{action}</div>}
    </div>
  );
}
export default EmptyState;
