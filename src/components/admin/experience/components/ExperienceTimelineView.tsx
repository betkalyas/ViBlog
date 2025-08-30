import { Timeline, List } from "antd";
import {
  ClockCircleOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import type { ExperienceItem } from "../../../../../types";
import "../../../AdminSection.css";

interface ExperienceTimelineViewProps {
  items: ExperienceItem[];
  onEdit: (item: ExperienceItem) => void;
  onDelete: (id: string) => void;
}

const ExperienceTimelineView = ({
  items,
  onEdit,
  onDelete,
}: ExperienceTimelineViewProps) => {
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
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-company-location">
                {item.company}, {item.city}, {item.country}
              </p>
            </div>
          </div>

          <p className="timeline-description">{item.description}</p>
          
          {item.tasks && item.tasks.length > 0 && (
            <List
              size="small"
              dataSource={item.tasks}
              renderItem={(task) => (
                <List.Item>
                  <span className="timeline-task">• {task}</span>
                </List.Item>
              )}
            />
          )}
          
          <div className="timeline-technologies">
            {item.tags &&
              item.tags.map((tech, index) => (
                <span key={index} className="timeline-tech">
                  {tech}
                </span>
              ))}
          </div>
        </div>
      ),
    }));

  return (
    <div className="experience-content">
      {timelineItems.length > 0 ? (
        <Timeline
          items={timelineItems}
          className="experience-timeline admin-experience-timeline"
          mode="left"
        />
      ) : (
        <p>Aucune information sur l'expérience disponible.</p>
      )}
    </div>
  );
};

export default ExperienceTimelineView;