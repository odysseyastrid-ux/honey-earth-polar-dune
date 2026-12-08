import { createFileRoute } from "@tanstack/react-router";
import { StudyApp } from "@/revision/ui";

export const Route = createFileRoute("/")({
  component: StudyApp,
});
