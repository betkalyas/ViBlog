import { Timeline } from "antd";
import {
  ClockCircleOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import type { EducationItem } from "../../../../../types";
import "../../../AdminSection.css";

interface EducationTimelineViewProps {
  items: EducationItem[];
  onEdit: (item: EducationItem) => void;
  onDelete: (id: string) => void;
}

const EducationTimelineView = ({
  items,
  onEdit,
  onDelete,
}: EducationTimelineViewProps) => {
  const timelineItems = items
    .sort((a, b) => (b.order || 0) - (a.order || 0))
    .map((item) => ({
      children: (
        <div className="admin-timeline-item">
          <div className="timeline-header">
            <div className="timeline-date">
              <ClockCircleOutlined /> {item.from} - {item.to}
            </div>
            <div>
              <div className="timeline-actions">
                <EditOutlined
                  className="action-icon edit-icon"
                  onClick={() => onEdit(item)}
                />
                <DeleteOutlined
                  className="action-icon delete-icon"
                  onClick={() => onDelete(item.id)}
                />
              </div>
              <h3 className="timeline-title">{item.title} - {item.subtitle}</h3>
              <p className="timeline-institute-location">
                {item.institute}, {item.city}, {item.country}
              </p>
            </div>
          </div>

          <div className="timeline-tags">
            {item.tags && item.tags.map((tag, index) => (
              <span key={index} className="timeline-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      ),
    }));

  return (
    <div className="education-content">
      {timelineItems.length > 0 ? (
        <Timeline
          items={timelineItems}
          className="education-timeline admin-education-timeline"
          mode="left"
        />
      ) : (
        <p>Aucune information sur l'éducation disponible.</p>
      )}
    </div>
  );
};

export default EducationTimelineView;