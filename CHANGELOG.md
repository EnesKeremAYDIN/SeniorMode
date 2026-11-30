# Changelog

## 1.2.5

- Added a canonical one-sentence applicability line and a concise limiting case to each of the 107 engineering records. MCP search returns both fields, while full decision details remain available on demand.
- Updated the MCP tool contract, Skill guidance, catalog indexes, contribution instructions and all 26 generated README languages. Added validation and stdio coverage for single-sentence summaries and the dominant-artist shuffle edge case.

## 1.2.0

- Added a canonical discovery decision selector to all 107 engineering records. MCP search now returns the selected applicability and trade-off with a bounded heuristic relevance score, while full record content stays on demand.
- Kept the existing MCP tools and CLI search result contract. Clarified that search results are a shortlist and the score is not a confidence probability.
- Added applicability and trade-off metadata to the Skill catalog index, documented the field in the record template and contribution guide, and refreshed MCP result descriptions in all 26 README languages.

## 1.1.0

- Expanded the engineering library to 107 records, including guidance for TOTP enrollment, MFA recovery, passkeys, and step-up authentication.
- Added the security records to every localized Skill Directory and refreshed all generated READMEs and catalog indexes.
- Added natural-language security discovery cases and queries to the retrieval regression suite.
- Added a narrated 26-second shuffle walkthrough with optional captions and a readable transcript to the existing Shuffle Lab.
- Updated the package, Gemini CLI manifest, and documentation for the new release.

## 1.0.0

- 103 engineering decision records in 13 categories, with implementation guidance, verification checks and source references.
- Build and Audit workflows for new and existing projects, with 16 on-demand engineering standards.
- Local English and Turkish search with SQLite FTS5 and a CLI. The optional read-only MCP server also exposes all 16 standards and the Build, Audit and operating guidance on demand.
- Skill installation guides for Codex, Claude Code, Cursor, Gemini CLI and OpenCode, including AI-assisted, CLI-managed and manual setup.
- Runnable music shuffle, reservation, payment retry and cursor pagination examples. The localized READMEs show shuffle results and a checkout walkthrough in Markdown.
- Eight localized READMEs with setup, examples, FAQ and roadmap. The complete Skill Directory links directly to each canonical record.
- A contribution guide in eight languages and an accessibility policy with a link to report barriers.
- A 74-query retrieval regression and optional paired discovery and implementation benchmarks. Discovery can use the installed skill or a local MCP server.
