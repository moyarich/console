import { MarkdownValue } from "./components/MarkdownValue/MarkdownValue";
import {
  createConsoleMarkdownAddon as createHeadlessAddon,
  createConsoleMarkdownValueRenderer,
  type ConsoleMarkdownHeadlessOptions,
} from "./headless";
export * from "./headless";
export { MarkdownValue };

const renderMarkdown: ConsoleMarkdownHeadlessOptions["render"] = (text) => (
  <MarkdownValue text={text} />
);
export const markdownValueRenderer = createConsoleMarkdownValueRenderer({
  render: renderMarkdown,
});

export function createConsoleMarkdownAddon(
  options: Partial<ConsoleMarkdownHeadlessOptions> = {},
) {
  return createHeadlessAddon({ render: options.render ?? renderMarkdown });
}
