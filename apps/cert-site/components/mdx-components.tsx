import type { MDXComponents } from "mdx/types";
import { ImageProps } from "next/image";
import Image from "next/image";

const components: MDXComponents = {
  // Allows customizing built-in components, e.g. to add styling.
  h1: ({ children }) => <h1 style={{}}>{children}</h1>,
  img: (props) => (
    <Image
      sizes="100vw"
      style={{ width: "100%", height: "auto" }}
      {...(props as ImageProps)}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
