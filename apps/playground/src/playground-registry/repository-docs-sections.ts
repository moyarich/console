import { createMdxSection } from "@src/content/mdxSection";
import registry from "../../registry.config";
import { DOCS_MODULES } from "./registrySources.generated";

export const REPOSITORY_DOCS_SECTIONS = createMdxSection({
  id: "docs",
  label: registry.sources.docs.navigation.label,
  modules: Object.fromEntries(
    Object.entries(DOCS_MODULES).map(([path, module]) => [
      path,
      { ...module, sourcePath: `docs/${path.replace(/^\.\//, "")}` },
    ]),
  ),
});
