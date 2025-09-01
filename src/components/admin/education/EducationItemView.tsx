import { Typography, Card, Tag, Button } from "antd";
import { ClockCircleOutlined, EditOutlined } from "@ant-design/icons";
import type { EducationItem } from "../../../types";
import "../AdminSection.css";

const { Title, Text } = Typography;

/**
 * Component to display an education item in a non-editable format (similar to public view)
 * Includes an edit button to open the item in edit mode
 */
const EducationItemView = ({
  item,
  onEdit,
}: {
  item: EducationItem;
  onEdit: (item: EducationItem) => void;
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
          {item.subtitle}
        </Title>
        <Text type="secondary">
          <ClockCircleOutlined /> {item.from} - {item.to}
        </Text>
        <br />
        <Text type="secondary">
          {item.institute}, {item.city}, {item.country}
        </Text>
      </div>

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

export default EducationItemView;
