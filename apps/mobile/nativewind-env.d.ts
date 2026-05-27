/// <reference types="react-native-css/types" />

declare module "*.css";
declare module "*.module.css" {
  const classes: Record<string, string>;
  export default classes;
}

declare module "react-native-css" {
  import type { ComponentType } from "react";

  export function useNativeVariable(name: string): string | undefined;
  export function useCssElement<P extends object>(
    component: ComponentType<P>,
    props: P & { className?: string },
    mapping: Record<string, string>,
  ): React.ReactElement;
}
