# Contributing

Please use a public issue for a reproducible error or integration question. A small invented price series, UTC start, mode, power and expected result are usually enough. Keep names, personal bills, meter identifiers, internal links, account information and credentials out of reports. Avoid attaching real exported plans.

Before proposing a change, run `node test.mjs` and `node example.mjs` in Node 22 or later. Add a small regression example for any corrected calculation. Update both `run.mjs` and the embedded implementation in `index.html`. The test suite checks that they match.

Open the page offline at phone and desktop widths. Check the sample, a negative price, duplicate or missing values, a cross-midnight run and a JSON export. Keep network requests and equipment controls out of the planner.

Tidegrid periodically summarizes public repository counts and classifies a limited sample of open issues to prepare maintenance checklists. It does not contact contributors, use a tracking pixel, or collect the prices entered in the planner.
