import * as TestResultsHeadless from "@moyarich/console-addon-test-results/headless";
import * as TestResultsAddonPackage from "@moyarich/console-addon-test-results";
import * as AnimationHeadless from "@moyarich/console-addon-animation/headless";
import * as CommandInputHeadless from "@moyarich/console-addon-command-input/headless";
import * as AnnotationsHeadless from "@moyarich/console-addon-annotations/headless";
import * as FilteringHeadless from "@moyarich/console-addon-filtering/headless";
import * as MarkdownHeadless from "@moyarich/console-addon-markdown/headless";
import * as MetadataHeadless from "@moyarich/console-addon-metadata/headless";
import * as ProcessStateHeadless from "@moyarich/console-addon-process-state/headless";
import * as ResizableHeadless from "@moyarich/console-addon-resizable/headless";
import * as SearchHeadless from "@moyarich/console-addon-search/headless";
import * as SelectionHeadless from "@moyarich/console-addon-selection/headless";
import * as MetadataAddonPackage from "@moyarich/console-addon-metadata";
import * as ProcessStateAddonPackage from "@moyarich/console-addon-process-state";
import * as AnnotationsAddonPackage from "@moyarich/console-addon-annotations";
import * as AnimationAddonPackage from "@moyarich/console-addon-animation";
import * as NavigationAddonPackage from "@moyarich/console-addon-navigation";
import * as SelectionAddonPackage from "@moyarich/console-addon-selection";
import * as ConsolePackage from "@moyarich/console";
import * as ConsoleCorePackage from "@moyarich/console-core";
import * as DataExportAddonPackage from "@moyarich/console-addon-data-export";
import * as DiagnosticsAddonPackage from "@moyarich/console-addon-diagnostics";
import * as FilteringAddonPackage from "@moyarich/console-addon-filtering";
import * as ImperativeScrollingAddonPackage from "@moyarich/console-addon-imperative-scrolling";
import * as MarkdownAddonPackage from "@moyarich/console-addon-markdown";
import * as CommandInputAddonPackage from "@moyarich/console-addon-command-input";
import * as ConsoleFeedAddonPackage from "@moyarich/console-addon-console-feed";
import * as XtermAddonPackage from "@moyarich/console-addon-xterm";
import * as LinksAddonPackage from "@moyarich/console-addon-links";
import * as SessionAddonPackage from "@moyarich/console-addon-session";
import * as SearchAddonPackage from "@moyarich/console-addon-search";
import * as ResizableAddonPackage from "@moyarich/console-addon-resizable";
import * as LucideReact from "lucide-react";
import * as React from "react";
import * as JSXRuntime from "react/jsx-runtime";

/** Built-in dependencies available to all runnable playground examples. */
export const DEFAULT_RUNTIME_MODULES: Readonly<Record<string, unknown>> = {
  "@moyarich/console-addon-animation/headless": AnimationHeadless,
  "@moyarich/console-addon-annotations/headless": AnnotationsHeadless,
  "@moyarich/console-addon-command-input/headless": CommandInputHeadless,
  "@moyarich/console-addon-filtering/headless": FilteringHeadless,
  "@moyarich/console-addon-markdown/headless": MarkdownHeadless,
  "@moyarich/console-addon-metadata/headless": MetadataHeadless,
  "@moyarich/console-addon-process-state/headless": ProcessStateHeadless,
  "@moyarich/console-addon-resizable/headless": ResizableHeadless,
  "@moyarich/console-addon-search/headless": SearchHeadless,
  "@moyarich/console-addon-selection/headless": SelectionHeadless,
  "@moyarich/console-addon-metadata": MetadataAddonPackage,
  "@moyarich/console-addon-test-results/headless": TestResultsHeadless,
  "@moyarich/console-addon-test-results": TestResultsAddonPackage,
  "@moyarich/console-addon-process-state": ProcessStateAddonPackage,
  "@moyarich/console-addon-annotations": AnnotationsAddonPackage,
  "@moyarich/console-addon-animation": AnimationAddonPackage,
  "@moyarich/console-addon-navigation": NavigationAddonPackage,
  "@moyarich/console-addon-selection": SelectionAddonPackage,
  react: React,
  "react/jsx-runtime": JSXRuntime,
  "react/jsx-dev-runtime": JSXRuntime,
  "@moyarich/console": ConsolePackage,
  "@moyarich/console-core": ConsoleCorePackage,
  "@moyarich/console/styles.css": {},
  "@moyarich/console-addon-data-export": DataExportAddonPackage,
  "@moyarich/console-addon-diagnostics": DiagnosticsAddonPackage,
  "@moyarich/console-addon-filtering": FilteringAddonPackage,
  "@moyarich/console-addon-imperative-scrolling":
    ImperativeScrollingAddonPackage,
  "@moyarich/console-addon-markdown": MarkdownAddonPackage,
  "@moyarich/console-addon-command-input": CommandInputAddonPackage,
  "@moyarich/console-addon-command-input/styles.css": {},
  "@moyarich/console-addon-console-feed": ConsoleFeedAddonPackage,
  "@moyarich/console-addon-xterm": XtermAddonPackage,
  "@moyarich/console-addon-links": LinksAddonPackage,
  "@moyarich/console-addon-search": SearchAddonPackage,
  "@moyarich/console-addon-session": SessionAddonPackage,
  "@moyarich/console-addon-resizable": ResizableAddonPackage,
  "@moyarich/console-addon-resizable/styles.css": {},
  "lucide-react": LucideReact,
};
