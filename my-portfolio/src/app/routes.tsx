import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Fotografie } from "./pages/Fotografie";
import { WebDev } from "./pages/WebDev";
import { Design } from "./pages/Design";
import { Other } from "./pages/Other";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { ProjectDetail } from "./pages/ProjectDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "fotografie", Component: Fotografie },
      { path: "fotografie/:projectId", Component: ProjectDetail },
      { path: "webdev", Component: WebDev },
      { path: "webdev/:projectId", Component: ProjectDetail },
      { path: "design", Component: Design },
      { path: "design/:projectId", Component: ProjectDetail },
      { path: "other", Component: Other },
      { path: "other/:projectId", Component: ProjectDetail },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
    ],
  },
], { basename: "/mb_portfolio" });
