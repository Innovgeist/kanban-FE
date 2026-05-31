import {
  Modal,
  Stack,
  Text,
  Badge,
  Group,
  Button,
  Divider,
  Paper,
  Avatar,
  ThemeIcon,
} from "@mantine/core";
import {
  IconCalendar,
  IconUser,
  IconUsers,
  IconMail,
  IconEdit,
  IconTrash,
} from "@tabler/icons-react";
import type { Card } from "../../types";

interface Props {
  opened: boolean;
  onClose: () => void;
  card: Card | null;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function CardDetailsModal({
  opened,
  onClose,
  card,
  onEdit,
  onDelete,
}: Props) {
  if (!card) return null;

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case "LOW":
        return "gray";
      case "MEDIUM":
        return "blue";
      case "HIGH":
        return "orange";
      case "URGENT":
        return "red";
      default:
        return "blue";
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      centered
      size="md"
      radius="lg"
      title={
        <Group gap="xs">
          <Text fw={700} size="lg">
            Card Details
          </Text>
        </Group>
      }
    >
      <Stack gap="sm">

        {/* Title */}
        <Paper withBorder p="sm" radius="md">
          <Group justify="space-between">
            <Text fw={700} size="lg">
              {card.title}
            </Text>

            <Badge
              color={getPriorityColor(card.priority)}
              variant="light"
              size="lg"
            >
              {card.priority}
            </Badge>
          </Group>
        </Paper>

        {/* Description */}
        <Paper withBorder p="sm" radius="md">
          <Text fw={600} size="sm" mb={4}>
            Description
          </Text>

          <Text size="sm" c="dimmed">
            {card.description || "No description available"}
          </Text>
        </Paper>

        {/* Due Date */}
        <Paper withBorder p="sm" radius="md">
          <Group gap="xs">
            <ThemeIcon color="blue" variant="light">
              <IconCalendar size={16} />
            </ThemeIcon>

            <div>
              <Text fw={600} size="sm">
                Due Date
              </Text>

              <Text size="sm" c="dimmed">
                {card.expectedDeliveryDate
                  ? new Date(
                      card.expectedDeliveryDate
                    ).toLocaleDateString()
                  : "Not Set"}
              </Text>
            </div>
          </Group>
        </Paper>

        {/* Reviewer */}
        <Paper withBorder p="sm" radius="md">
          <Group gap="sm">
            <ThemeIcon color="green" variant="light">
              <IconUser size={16} />
            </ThemeIcon>

            <div>
              <Text fw={600} size="sm">
                Reviewer
              </Text>

              {card.reviewerId &&
              typeof card.reviewerId === "object" ? (
                <>
                  <Text size="sm">
                    {card.reviewerId.name}
                  </Text>

                  <Text size="xs" c="dimmed">
                    {card.reviewerId.email}
                  </Text>
                </>
              ) : (
                <Text size="sm" c="dimmed">
                  Not Assigned
                </Text>
              )}
            </div>
          </Group>
        </Paper>

        {/* Assigned Members */}
        <Paper withBorder p="sm" radius="md">
          <Group mb="xs">
            <ThemeIcon color="violet" variant="light">
              <IconUsers size={16} />
            </ThemeIcon>

            <Text fw={600} size="sm">
              Assigned Members
            </Text>
          </Group>

          {card.assignedTo?.length ? (
            <Stack gap={6}>
              {card.assignedTo.map((user) => (
                <Group key={user._id} justify="space-between">
                  <Group gap="xs">
                    <Avatar size="sm" radius="xl">
                      {user.name?.charAt(0)}
                    </Avatar>

                    <Text size="sm">
                      {user.name}
                    </Text>
                  </Group>

                  <Text size="xs" c="dimmed">
                    {user.email}
                  </Text>
                </Group>
              ))}
            </Stack>
          ) : (
            <Text size="sm" c="dimmed">
              No members assigned
            </Text>
          )}
        </Paper>

        {/* Created By */}
        <Paper withBorder p="sm" radius="md">
          <Group gap="sm">
            <ThemeIcon color="cyan" variant="light">
              <IconMail size={16} />
            </ThemeIcon>

            <div>
              <Text fw={600} size="sm">
                Created By
              </Text>

              <Text size="sm">
                {card.createdBy?.name || "Unknown"}
              </Text>

              <Text size="xs" c="dimmed">
                {card.createdBy?.email}
              </Text>
            </div>
          </Group>
        </Paper>

        {/* Dates */}
        <Paper withBorder p="sm" radius="md">
          <Text fw={600} size="sm">
            Created Date
          </Text>

          <Text size="sm" c="dimmed">
            {card.createdAt
              ? new Date(card.createdAt).toLocaleString()
              : "Unknown"}
          </Text>

          {card.reviewRequestEmailSentAt && (
            <>
              <Divider my="xs" />

              <Text fw={600} size="sm">
                Review Email Sent
              </Text>

              <Text size="sm" c="dimmed">
                {new Date(
                  card.reviewRequestEmailSentAt
                ).toLocaleString()}
              </Text>
            </>
          )}
        </Paper>

        {/* Buttons */}
        <Group justify="flex-end" mt="xs">
          <Button
            leftSection={<IconEdit size={16} />}
            variant="light"
            color="blue"
            onClick={onEdit}
          >
            Edit
          </Button>

          <Button
            leftSection={<IconTrash size={16} />}
            color="red"
            onClick={onDelete}
          >
            Delete
          </Button>
        </Group>

      </Stack>
    </Modal>
  );
}