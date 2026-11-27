window.STATUS = {
  project: "Pixel Weekend Jam", goal: "A one-page website where visitors learn the date and place and register.", updated: "2026-11-27",
  steps: [
    // status: todo | doing | blocked | done · handoff in English, at most 3 lines
    { id: "01", title: "Build the page", phase: "Build", model: "sonnet", effort: "medium", after: [], status: "done", handoff: "Built index.html and styles.css in the root; id and Register-link greps pass.\n375 px browser check NOT run (headless Chrome needed approval, non-interactive run).\nStep 02 needs browser access for the 375 px, console and Register-click checks." },
    { id: "02", title: "Verify and fix", phase: "Check", model: "sonnet", effort: "medium", after: ["01"], status: "todo", handoff: "" }
  ],
  open: [],
  metrics: [],
  reports: []
};
