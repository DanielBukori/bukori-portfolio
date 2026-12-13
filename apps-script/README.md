# Work progress sheet sync

This script publishes work-only weekly achievements, today's work tasks, and project progress. It does not read or publish personal routine data.

## Set up the spreadsheet

Open the spreadsheet and choose **Extensions > Apps Script**. Replace the script with [`Code.gs`](./Code.gs), save, and run `setupRoutineSheets()` once. Authorize the script when Google asks.

The setup adds two tabs without deleting existing tabs or data:

### `Daily Work`

| Date | Task | Project | Status |
| --- | --- | --- | --- |
| 2026-12-14 | Finish authentication flow | ShulePlus ERP | Completed |
| 2026-12-14 | Review network lab notes | Cybersecurity Labs | Pending |

Add one row per work task. Use a valid date, a task name, and `Completed` or `Pending` as the status. The weekly percentage is completed tasks divided by all work tasks dated in the current Monday-to-Sunday week. Only rows in this tab are counted.

### `Projects`

| Project | Progress (%) | Status | Updated At |
| --- | --- | --- | --- |
| ShulePlus ERP | 35 | In progress | 2026-12-14 |
| Cybersecurity Labs | 60 | In progress | 2026-12-14 |

Enter progress as a number from 0 to 100. `Status` and `Updated At` are optional; the status is inferred from progress when blank.

## Publish the web app

In Apps Script, choose **Deploy > Manage deployments**, edit the existing web app deployment, select **New version**, and deploy. The web app must execute as you and allow access to anyone because the public portfolio fetches it without signing in. Publish only work tasks and project details that are appropriate for a public portfolio.

If you create a new deployment instead, replace `APPS_SCRIPT_URL` in `src/components/LiveRoutine.tsx` with its `/exec` URL.
