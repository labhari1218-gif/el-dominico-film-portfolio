<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep research paper data separate from its presentation; this preserves publication order and link availability independently of layout.
- Research carousel rotation reverses at each endpoint and uses circular flanking offsets; pointer presence, keyboard focus, dragging, inspection, and reduced motion suspend automatic movement without disabling manual controls.
- Research diagram inspection uses a full-screen Radix dialog with fit and native-resolution views; this preserves focus handling and avoids cropping mixed-aspect diagrams.
- About section content lives in src/components/about/about-content.ts, separate from its animated presentation; this keeps copy edits independent of layout.
- Education and teaching data stay separate from numbered-row presentation; the robot's sticky container shares one grid with both blocks so it remains pinned through the final teaching row.
- Education scroll motion uses spring-smoothed section progress for the robot and viewport observers for row spotlights; reduced-motion preferences disable drift, tilt, and translation.
- Honors data stays separate from its synchronized timeline and fan gallery; missing credential images use explicitly pending typographic tiles, never fabricated certificates.
