# Legacy Vercel redirect

The existing `portfolio` project in `nstrange18s-projects` hosts a static,
prebuilt redirect. It contains no API, functions or copy of the portfolio.
Only the `strange-codes.vercel.app` alias is reassigned. Keep automatic Git
deployment disabled in the repository's root `vercel.json`.

Copy `config.json` into an isolated deployment directory at
`.vercel/output/config.json`. Create `.vercel/output/static/` containing a
minimal fallback HTML file. Deploy from that directory using:

```powershell
vercel deploy --prebuilt --project portfolio --scope nstrange18s-projects --prod --skip-domain --yes
vercel alias set <new-deployment-hostname> strange-codes.vercel.app --scope nstrange18s-projects
```

Test a copy with status **307** first. Verify the root, query parameters,
existing paths and `/Nwuba_Allen_Full_Stack_Developer_CV.pdf?download=1`.
Only after these pass, deploy the committed **308** configuration and repeat
the checks. The Build Output API route preserves the pathname and query string.
Do not use `promote`, which would also reassign other project aliases.

Recovery: the previous portfolio deployment is preserved at
`portfolio-jaau6huep-nstrange18s-projects.vercel.app`
(`dpl_7UCDzY62CweyxZ9bsCA2J1w4JEQW`). Restore only the legacy alias with:

```powershell
vercel alias set portfolio-jaau6huep-nstrange18s-projects.vercel.app strange-codes.vercel.app --scope nstrange18s-projects
```

A 308 can be cached by visitors, so reassignment does not clear redirects already
cached in their browsers. Do not delete previous deployments during recovery.
