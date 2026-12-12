# SciOly.eshiv.net handoff

## What we decided

- Use this hub to coach the 2027 Science Olympiad season for Circuit Lab and Thermodynamics. Default to Division B because both season handbooks target it.
- The initial Google Drive scan used a different account from the one requested. The two uploaded event archives then became the source of truth for this project.
- Start coaching sessions with progress and five choices: Concept & Formula Review, Practice Quiz / Mini-Test, Lab & Problem-Solving Drills, Cheat Sheet / Reference Builder, and Gap Check.
- Cite source documents and original PDF pages. Show substitutions, units, and significant figures. In practice, wait for the student's attempt before showing a full solution. Clearly label gaps before providing outside information.

## What was built

- A private static website with the five study modes, a searchable resource library, a separate index for 12 tests and keys, and 25 milestones across the two events.
- The five supplied study documents are represented as six files because the 211-page Thermodynamics starter pack is split into two PDFs. Page references use the original page numbers.
- Notes, selected formulas, milestone progress, quiz scores, and device trials use localStorage. Personal files use IndexedDB. Progress and personal files are specific to the browser and site origin.
- Circuit Lab still needs detailed meter-setup and troubleshooting practice. Thermodynamics device prediction needs the student's own measured trials. The uploads use draft-based competition material and omit the final official rulebook.
- The site is a static app. The companion prompts run in ChatGPT when paired with the source materials. They do not require an API key or add an AI service to the website.

Live site: https://scioly-eshiv.mayank-bhatt-4308.chatgpt.site

## Copy and run

The source ZIP contains the hosting manifest, all HTML, CSS, JavaScript, the icon, and these handoff documents. Download the six separately supplied files into `dist/resources/` with their listed filenames to complete the local library. The copyable text export contains the same application code grouped by filename.

From the extracted project root, run:

```sh
python -m http.server 8000 --directory dist
```

Then open http://localhost:8000/. No package installation or build step is required. The stylesheet requests Google Fonts and has local font fallbacks. For another hosting provider, publish the contents of `dist/`. The included Sites hosting manifest identifies the current private project. Replace its project ID only when provisioning a different Sites project.

The handoff page uses a generated ZIP and text export. After copying this project, these two optional downloads are generated artifacts and are delivered separately on the live handoff page.
