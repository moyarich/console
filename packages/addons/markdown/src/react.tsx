import { MarkdownValue, type MarkdownValueOptions } from "./components/MarkdownValue/MarkdownValue";
import {
  createConsoleMarkdownAddon as createHeadlessAddon,
  createConsoleMarkdownValueRenderer,
  type ConsoleMarkdownHeadlessOptions,
} from "./headless";
export * from "./headless";
export { MarkdownValue };
export type { MarkdownValueOptions };

const renderMarkdown: ConsoleMarkdownHeadlessOptions["render"] = (text) => (
  <MarkdownValue text={text} />
);
export const markdownValueRenderer = createConsoleMarkdownValueRenderer({
  render: renderMarkdown,
});

export function createConsoleMarkdownAddon(
  options: Partial<ConsoleMarkdownHeadlessOptions> & MarkdownValueOptions = {},
) {
  const { render, ...presentation } = options;
  return createHeadlessAddon({
    render: render ?? ((text) => <MarkdownValue text={text} {...presentation} />),
  });
}
