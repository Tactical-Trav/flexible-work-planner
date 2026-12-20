# Flexible Work Planner

Find the least expensive whole hours for a fixed-power job. Use a continuous block for a build or an archive. Use split hours for independent tasks that can pause without a restart cost.

[Download the offline planner](https://github.com/Tactical-Trav/flexible-work-planner/releases/latest/download/Flexible-Work-Planner.html) · [Release files](https://github.com/Tactical-Trav/flexible-work-planner/releases/latest) · [Integration example](example.mjs)

## Try it

1. Download the HTML file and open it in a modern browser. You can also open `index.html` from the source archive.
2. Enter the power in kW, hours of work, first available UTC hour and a sequence of hourly prices in euros per MWh. Multiply €/kWh by 1,000 to convert to €/MWh.
3. Compare the cheapest schedule with starting immediately. Export the proposed hours and original inputs as JSON if needed. The file contains the prices you entered, so review it before sharing.

No sign-in or installation is required for the browser version. The planner makes no automatic network requests. Input stays on your device. No equipment is controlled.

## Example

Suppose a 2 kW job needs two hours, with four hourly prices of 120, 30, 80 and 40 €/MWh. Starting immediately costs €0.30. The cheapest continuous block costs €0.22. Splitting the work between hours two and four costs €0.14. All three plans consume 4 kWh.

The bundled historical example has different prices. It uses a 1 kW load and two consecutive hours. The computed cost is €0.32201, compared with €0.4068775 for an immediate start.

## Use it in a project

With Node.js 22 or later, run the following in the extracted directory. There are no package dependencies or installation scripts.

```sh
node test.mjs
node run.mjs sample.json
node example.mjs
```

Or import the function directly.

```js
import {run} from './run.mjs'
const result = run({
  rows: [
    ['2026-12-20T10:00:00.000Z',120],
    ['2026-12-20T11:00:00.000Z',30],
    ['2026-12-20T12:00:00.000Z',80],
    ['2026-12-20T13:00:00.000Z',40]
  ],
  slots: 2, kW: 2, mode: 'split'
})
console.log(result.hoursUTC, result.modeledEUR)
```

| Field | Accepted values |
| --- | --- |
| `rows` | Consecutive UTC hour starts with milliseconds and trailing Z, paired with numeric prices. Up to 2,000 rows in Node and 96 in the browser. Convert local timestamps to UTC before supplying them. |
| `slots` | 1–96 whole hours, no more than the number of rows. Default 2. |
| `mode` | `continuous` for a single block, or `split` for the cheapest independent hours. Default continuous. |
| `kW` | Constant power greater than zero and at most 10,000 kW. Default 1. |

The solver rounds each price to six decimal places and requires absolute values at most 1,000,000 €/MWh. Negative prices are allowed. Ties favor earlier hours. Missing or duplicate hours fail validation. The terminal command returns JSON, or exits with an error for invalid input. Use the original `input` member of a browser export as the input to `run`.

## Limitations

The output is a model. It assumes prices are known, tasks can run at the selected times and each running hour consumes the stated power. It ignores demand charges, start costs, taxes, other tariffs and safety constraints. The tool never checks that a price is current. It does not predict bill savings or generate cash.

## Feedback

[Report a problem or describe an integration](https://github.com/Tactical-Trav/flexible-work-planner/issues/new/choose). Use synthetic examples and omit private information. See [contributing](CONTRIBUTING.md) for the checks to run before proposing a change.

## License and sample data

The software uses the [MIT license](LICENSE). The sample values are adapted from Bundesnetzagentur / SMARD.de via [Fraunhofer ISE Energy-Charts](https://api.energy-charts.info/price?bzn=DE-LU&start=2026-12-19&end=2026-12-21), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Tidegrid averaged complete market intervals into hourly prices and selected twelve hours on December 20–21, 2026. Example outputs derive from that snapshot. Retain the data credit with the example. No endorsement is implied.
