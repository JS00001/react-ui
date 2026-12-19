![Sencorp React UI](https://cdn.sencorpllc.com/sencorp-react-ui-documentation.png)

# @sencorp/react-ui

Commonly used React UI components, ready to customize with your own design system.

## Install

Use React 18 or 19. Install the package and Motion 12:

```sh
npm install @sencorp/react-ui "motion@^12.23.0"
```

## Choose a component

Follow the setup guide for each component you want to use:

| Component | Import path | Setup guide |
| --- | --- | --- |
| Table | `@sencorp/react-ui/table` | [Table](docs/table.md) |
| Modal | `@sencorp/react-ui/modal` | [Modal](docs/modal.md) |
| Sidebar | `@sencorp/react-ui/sidebar` | [Sidebar](docs/sidebar.md) |
| Overlay provider | `@sencorp/react-ui/overlay` | [Modals and sidebars](#using-modals-and-sidebars-together) |
| Toast | `@sencorp/react-ui/toast` | [Toast](docs/toast.md) |

Import the shared stylesheet once at your app root. It includes styles for all components and does not require Tailwind:

```tsx
import "@sencorp/react-ui/styles.css";
```

Or import only the component styles you need:

```tsx
import "@sencorp/react-ui/table/styles.css";
import "@sencorp/react-ui/modal/styles.css";
```

Sidebar and toast currently use inline styles and do not need a stylesheet.

For tables, wrap your table in `TableThemeProvider`.

For modals, register your components with `ModalProvider` at the app root and create a typed `useModal` wrapper.

For sidebars, register your components with `SidebarProvider` at the app root and create a typed `useSidebar` wrapper.

For toasts, mount `ToastProvider` once and call `toast.show()` with your content from any component or function.

## Using modals and sidebars together

Use `OverlayProvider` when your app opens modals from sidebars or sidebars from modals. Both components can access the same modal and sidebar hooks, and you can pass the existing modal and sidebar provider options to the shared provider.

```tsx
import { OverlayProvider } from "@sencorp/react-ui/overlay";

<OverlayProvider modals={modals} sidebars={sidebars}>
  <App />
</OverlayProvider>
```

Continue to use `useModal` and `useSidebar` with your respective component registries. You can import both hooks and components from `@sencorp/react-ui/overlay`. Modals appear above sidebars, so close a modal when you want to transition directly to a sidebar.

## Try the demo

Use Node.js 22.12 or newer. In this repository, run:

```sh
npm install
npm run dev
```

Open the local URL printed in your terminal.
