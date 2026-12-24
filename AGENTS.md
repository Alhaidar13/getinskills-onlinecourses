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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Single dark glass theme: all colors, gradients and glass/glow utilities are tokens in `src/styles.css`; there is no light mode. Why: keeps every section visually consistent.
- Landing page sections live as one component each in `src/components/site/`, composed in `src/routes/index.tsx`; shared section headings come from `SectionHeading.tsx`. Why: sections are added in stages.
- Plans, courses and contact details live in `src/lib/site-data.ts`; pages other than the home page wrap their content in `PageShell` (navbar + footer). Why: one source for prices and links, one shared frame.
- In-app navigation uses `<Link>`; home sections are reached with `<Link to="/" hash="…">` so they work from every page. Why: plain `#anchors` break on subpages.
