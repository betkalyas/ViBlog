import { Typography, Card, Tag, Button, List } from "antd";
import { ClockCircleOutlined, EditOutlined } from "@ant-design/icons";
import type { ExperienceItem } from "../../../types";
import "../AdminSection.css";

const { Title, Text } = Typography;

/**
 * Component to display an experience item in a non-editable format (similar to public view)
 * Includes an edit button to open the item in edit mode
 */
const ExperienceItemView = ({
  item,
  onEdit,
}: {
  item: ExperienceItem;
  onEdit: (item: ExperienceItem) => void;
}) => {
  return (
    <Card
      className="item-card"
      title={
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>{item.title}</span>
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => onEdit(item)}
            aria-label="Modifier"
          />
        </div>
      }
    >
      <div style={{ marginBottom: "16px" }}>
        <Title level={5} style={{ marginBottom: "8px" }}>
          {item.company}
        </Title>
        <Text type="secondary">
          <ClockCircleOutlined /> {item.from} - {item.to}
        </Text>
        <br />
        <Text type="secondary">
          {item.city}, {item.country}
        </Text>
      </div>

      <div style={{ marginBottom: "16px" }}>
        <p>{item.description}</p>
      </div>

      {item.tasks && item.tasks.length > 0 && (
        <div style={{ marginBottom: "16px" }}>
          <List
            size="small"
            dataSource={item.tasks}
            renderItem={(task) => (
              <List.Item>
                <Text type="secondary">• {task}</Text>
              </List.Item>
            )}
          />
        </div>
      )}

      <div>
        {item.tags?.map((tag, index) => (
          <Tag key={index} color="blue">
            {tag}
          </Tag>
        ))}
      </div>
    </Card>
  );
};

export default ExperienceItemView;
