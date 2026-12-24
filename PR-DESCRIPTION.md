# Website refresh | Neerani, social links and navigation

**Navigation retest passed in Chrome on desktop and mobile emulation.** The requester approved reuse of the Neerani screenshot and confirmed both lab logs in the public Android app.

## WEB-01 through WEB-06

| Task | Status | Evidence and open items |
| --- | --- | --- |
| WEB-01 Languages | Website complete | Seven languages including Arabic across product copy, FAQ, pricing, technology, privacy and metadata. The team confirmed the count. The website selector is separate. |
| WEB-02 Homepage | Approved for reuse | Neerani appears between the solution introduction and Neero. Both viewports expose the [Google Play CTA](https://play.google.com/store/apps/details?id=com.upcheck.app). The existing upcheck-farm-app.jpg is retained as approved. |
| WEB-03 Workflows | Features confirmed | The showcase covers pond rounds through harvest. The internal review panel is gone. The showcase includes plankton and microbiology logging. See Android evidence below for the limits of version attribution. |
| WEB-04 Social | Links configured | Footer and download use [Instagram](https://www.instagram.com/utpl4tech/), [X](https://x.com/utpl4tech), [LinkedIn](https://www.linkedin.com/company/upcheck-india/) and [YouTube](https://www.youtube.com/@utpl-yt). YouTube returned the Upcheck &#124; Neerani title. Live click-through checks for every account on both devices remain open. |
| WEB-05 Branding | Source check passed | No mixed-case UpCheck matches in client text. Existing lettering on the yellow device artwork is preserved. |
| WEB-06 Navigation | Passed in Chrome | New pages open at the top, Back and Forward restore scroll positions and fragment links clear the sticky header. |

## QA on December 15, 2026

- npm run check passed (exit 0).
- npm run build passed (exit 0). Vite warned about the PostCSS from option and a 1,474.18 kB JavaScript bundle.
- git diff --check passed. Products data.ts starts with 69 6D 70, confirming no UTF-8 BOM.
- Playwright 1.62 and Chrome 158.0.8127.108 ran against local production assets. Desktop was 1440 x 900 and touch mobile emulation was 390 x 844. External requests were blocked for these runs. No uncaught page exceptions were recorded.

| Scenario | Desktop | Mobile |
| --- | --- | --- |
| Products at 1,700 px to Technology | Top | Top |
| Back to Products, then Forward to Technology | 1,700 then 0 px | 1,700 then 0 px |
| Technology to About | Top | Top |
| Direct #neerani-features and encoded #neerani%2Dfeatures | Heading visible | Heading visible |
| Same-page #flow-title, Back, Forward and Back | Correct targets | Correct targets |
| Back between anchors, then Technology via header | 1,923 px before, 0 after | 2,800 px before, 0 after |
| Repeat after previously leaving Technology at 950 px | 950 px before, 0 after | 950 px before, 0 after |
| Back from an anchor to plain Products, then Forward | 1,400 px then heading | 1,400 px then heading |
| Direct #%E0%A4%A, same-page #%ZZ and #missing-target | Top, no crash | Top, no crash |
| About after malformed and missing hashes | Top | Top |

### WEB-06 regression test

1. Start a fresh session at /products#neerani-features.
2. Follow a same-page link to #flow-title. The test used a temporary anchor in the browser.
3. Press Back once and confirm the Neerani heading is visible below the header.
4. Choose Technology from Explore on desktop or Solutions on mobile. Confirm the page opens at the top.
5. Repeat after leaving Technology at 950 px. Confirm new navigation still starts at zero.

The previous scroll manager could carry a Back action into the next link and replay a saved page position over an anchor. The update leaves ordinary history restoration to the browser. New routes reset to the top, fragment targets use layout positions unaffected by reveal animations, and each navigation cancels pending scroll work.

## Screenshots

Before uses a7d866b, the branch merge base with origin/main. After uses the local website-update working tree. The showcase comparison captures the section immediately after the solution introduction.

| View | Before | After |
| --- | --- | --- |
| Desktop home | ![desktop before home](qa-web/desktop-before-home.png) | ![desktop after home](qa-web/desktop-after-home.png) |
| Desktop showcase | ![desktop before showcase](qa-web/desktop-before-showcase.png) | ![desktop after showcase](qa-web/desktop-after-showcase.png) |
| Desktop menu | ![desktop before menu](qa-web/desktop-before-menu.png) | ![desktop after menu](qa-web/desktop-after-menu.png) |
| Mobile home | ![mobile before home](qa-web/mobile-before-home.png) | ![mobile after home](qa-web/mobile-after-home.png) |
| Mobile showcase | ![mobile before showcase](qa-web/mobile-before-showcase.png) | ![mobile after showcase](qa-web/mobile-after-showcase.png) |
| Mobile menu | ![mobile before menu](qa-web/mobile-before-menu.png) | ![mobile after menu](qa-web/mobile-after-menu.png) |

| Current page evidence | Desktop | Mobile |
| --- | --- | --- |
| Feature section | ![desktop Feature section](qa-web/desktop-after-features.png) | ![mobile Feature section](qa-web/mobile-after-features.png) |
| After anchor history | ![desktop After anchor history](qa-web/desktop-after-after-back.png) | ![mobile After anchor history](qa-web/mobile-after-after-back.png) |
| Header navigation to a previously visited page | ![desktop Header navigation to a previously visited page](qa-web/desktop-after-revisit.png) | ![mobile Header navigation to a previously visited page](qa-web/mobile-after-revisit.png) |

Before the fix, the same revisit opened at 950 px on [desktop](qa-web/desktop-before-revisit.png) and [mobile](qa-web/mobile-before-revisit.png). See the original header measurements for [desktop](qa-web/desktop-before-menu.json) and [mobile](qa-web/mobile-before-menu.json).

Raw results include [desktop](qa-web/desktop.json), [mobile](qa-web/mobile.json), [desktop header](qa-web/desktop-menu.json) and [mobile header](qa-web/mobile-menu.json). Each measurement lists the route, vertical scroll offset and target position relative to the viewport in CSS pixels.

## WEB-03 Android evidence

The [Android OTA branch snapshot](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/app.config.ts#L13) declares version and runtime 3.0.0. The [October QA record](https://github.com/Upcheck-India/Upcheckapp/blob/84b175b5/qa-runs/2026-10-02/00-plan.md) identifies native version 1.0.0, build 14. The [version display change](https://github.com/Upcheck-India/Upcheckapp/commit/92ce721c) explains the difference. These are source and historical QA references. The current Play version and active OTA are unconfirmed.

| Workflow | Android 3.0.0 source evidence |
| --- | --- |
| Ponds, crop cycles and rounds | [PondDashboardScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/ponds/PondDashboardScreen.tsx), [CycleDetailScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/cycles/CycleDetailScreen.tsx), [MorningRoundsScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/logs/MorningRoundsScreen.tsx) |
| Water, feed meals, tray residue and mortality | [WaterQualityLogScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/logs/WaterQualityLogScreen.tsx), [FeedLogScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/logs/FeedLogScreen.tsx), [FeedingTrayChecksScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/logs/FeedingTrayChecksScreen.tsx), [MortalityLogScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/logs/MortalityLogScreen.tsx) |
| Plankton counts and history | [PlanktonLogScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/logs/PlanktonLogScreen.tsx), [PlanktonHistoryScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/logs/History/PlanktonHistoryScreen.tsx) |
| Microbiology, Vibrio counts and history | [MicrobiologyLogScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/logs/MicrobiologyLogScreen.tsx), [MicrobiologyHistoryScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/logs/History/MicrobiologyHistoryScreen.tsx) |
| Offline records and sync | [recordSync](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/sync/recordSync.ts) |
| Sampling and feed advice | [SamplingLogScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/logs/SamplingLogScreen.tsx), [FeedAdvisorScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/engines/FeedAdvisorScreen.tsx) |
| Health alerts and symptom checks | [alerts](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/features/alerts.ts), [DiagnoseScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/diseases/DiagnoseScreen.tsx), [DiseaseRiskScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/engines/DiseaseRiskScreen.tsx) |
| Disease, chemicals and treatments | [DiseaseLogScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/logs/DiseaseLogScreen.tsx), [ChemicalLogScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/logs/ChemicalLogScreen.tsx), [TreatmentLogScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/logs/TreatmentLogScreen.tsx) |
| Aeration and calculators | [AerationScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/engines/AerationScreen.tsx), [DailyFeedCalculatorScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/calculators/DailyFeedCalculatorScreen.tsx), [GrowthAndHarvestScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/calculators/GrowthAndHarvestScreen.tsx) |
| Harvest decisions and partial or full harvests | [HarvestTimingScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/engines/HarvestTimingScreen.tsx), [HarvestLogScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/logs/HarvestLogScreen.tsx) |
| Costs, credit, income and returns | [MoneyScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/finance/MoneyScreen.tsx), [TransactionsScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/finance/TransactionsScreen.tsx), [ExpensesScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/finance/ExpensesScreen.tsx), [CycleResultScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/reports/CycleResultScreen.tsx) |
| Stock | [InventoryListScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/inventory/InventoryListScreen.tsx) |
| Tasks, access, attendance and leave | [TaskListScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/tasks/TaskListScreen.tsx), [TeamScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/main/TeamScreen.tsx), [AttendanceScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/attendance/AttendanceScreen.tsx), [LeaveRequestsScreen](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/screens/leave/LeaveRequestsScreen.tsx) |
| Reports and exports | [collect](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/features/export/collect.ts), [csv](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/features/export/csv.ts) |
| Seven languages including Arabic (team confirmation) | [index](https://github.com/Upcheck-India/Upcheckapp/blob/5cfe04c820fecbce298b292bc318eefb69f6d864/frontend/src/i18n/index.ts) |

### Release review

- On December 15, 2026, the requester confirmed that plankton and microbiology logging are available in the public Android app. The exact installed version was not supplied. Website QA did not independently test the Android app.
- Keep news and regional price coverage, offline bookmarks, gallery access, combined inventory and restocking, transaction filters, farm sections, targeted announcements, events, offers and notifications pending release checks. Do not infer availability from a backend merge.
