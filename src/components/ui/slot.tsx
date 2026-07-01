import { Children, cloneElement, isValidElement } from "react";

/** Minimal Slot: merges props (and className) onto a single child element. */
export function Slot({
  children,
  ...props
}: { children?: React.ReactNode } & Record<string, unknown>) {
  const child = Children.only(children);
  if (!isValidElement(child)) return null;

  const childProps = child.props as Record<string, unknown>;
  const merged: Record<string, unknown> = { ...props, ...childProps };

  if (props.className || childProps.className) {
    merged.className = [props.className, childProps.className]
      .filter(Boolean)
      .join(" ");
  }

  return cloneElement(child, merged);
}
