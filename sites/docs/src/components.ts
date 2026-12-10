/**
 * MDX globals registry — components available inside MDX without `import`.
 * Wired via `<Content components={components} />` in `[...slug].astro`.
 * Add new components here as you build (or install) them.
 */

import { Accordion, AccordionContent, AccordionTrigger } from "./components/ui/accordion";
import { Aside } from "./components/ui/aside";
import { Badge } from "./components/ui/badge";
import { Card } from "./components/ui/card";
import { CardGrid } from "./components/ui/card-grid";
import { CodeGroup } from "./components/ui/code-group";
import { PackageManagers } from "./components/ui/package-managers";
import { Step, Steps } from "./components/ui/steps";
import { Tabs, TabItem } from "./components/ui/tabs";

export const components = {
  Accordion,
  AccordionContent,
  AccordionTrigger,
  Aside,
  Badge,
  Card,
  CardGrid,
  CodeGroup,
  PackageManagers,
  Step,
  Steps,
  TabItem,
  Tabs,
};
