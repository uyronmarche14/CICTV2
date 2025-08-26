export * from "./content";

export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface LayoutProps extends ComponentProps {
  title?: string;
  description?: string;
}

export interface SectionProps extends ComponentProps {
  id?: string;
}
