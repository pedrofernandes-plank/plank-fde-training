import { CircleAlert, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type NoticeProps = {
  title: string;
  children?: React.ReactNode;
  variant?: "default" | "destructive";
};

export function Notice({ title, children, variant = "default" }: NoticeProps) {
  const Icon = variant === "destructive" ? CircleAlert : Info;

  return (
    <Alert variant={variant}>
      <Icon aria-hidden="true" />
      <AlertTitle>{title}</AlertTitle>
      {children && <AlertDescription>{children}</AlertDescription>}
    </Alert>
  );
}
