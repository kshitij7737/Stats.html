# Who Counts in the Classroom?
### Group 1 · Statistics · Interactive Presentation Companion

**Live classroom:** https://kshitij7737.github.io/Stats.html/

A zero-dependency, single-file HTML classroom demonstration accompanying the paper **Extra Paid Mathematics Classes and Final Grades**. It contains the original 395 G3 grade values, an animated illustrated classroom, two comparisons from the paper, and an explicitly separate exploratory sample-size tool.

## Demonstration order (about 60–90 seconds)
1. Open the live link on a laptop. Use **⛶ Present** for a distraction-free screen. Tap **Presenter notes** for optional speaking prompts.
2. Start with **All 395 records**. Show **181 paid**, **214 no paid** and a paid-minus-unpaid average grade difference of **+0.94/20**.
3. Press **Remove the 38 zeros** to reveal the hidden second comparison, and watch representative zero-grade students fade. The numbers become **173 paid** and **184 no paid**. The average difference moves to **−0.19/20**. Individual G3 values do not change; the included records do.
4. Optional: press **Explore student counts**. Drag the group sliders to select different numbers of the original recorded students. This is a **teaching illustration, not the study’s formal result**. Formal test results are hidden in this mode.
5. Optionally adjust the **pass mark** slider. It updates pass-rate classifications only, not the mean-grade comparison. The study's pass definition is G3 ≥ 10.

### Verified source facts

| Statistic | All recorded grades | Positive final grades only |
|---|---:|---:|
| Total records | 395 | 357 |
| Paid tuition records | 181 | 173 |
| No paid tuition records | 214 | 184 |
| Paid minus unpaid mean G3 | +0.94 | −0.19 |
| Welch p-value | 0.038 | 0.585 |
| 95% confidence interval for mean gap | [0.053, 1.821] | [−0.857, 0.484] |

Recorded zeros: **8** in paid tuition and **30** without paid tuition.

### Key scientific caveat
The groups were **not randomized**. The records cannot tell us why any zero was recorded. Removing zero scores conditions on the observed outcome and can introduce selection bias. None of the group differences establish that paid classes *caused* the observed marks.

### Visual design notes
The 12 large animated student illustrations are **representative vector artwork**, not photographs or one-to-one representations of the data. The expandable **record gallery** contains exactly **395 individual icons**, one per record. All graphics are drawn locally with SVG/CSS; no external animation services, tracking scripts, or network requests are needed.

### What is new in the studio edition
- **Detailed animated classroom dioramas** in both groups: windows, natural light, plants, wall clocks, bookshelves and illustrated student desks.
- **More expressive original SVG students**: blink, head tilts, breathing, light writing/pen motions, differing hair, glasses, clothing and school supplies. These are artistic representations, not photographs.
- **Mathematical proof**: an updating \`total G3 ÷ students = mean G3\` display. In the official zero-removal comparison the totals are unchanged (1,977 paid and 2,137 no-paid), while denominators change from 181/214 to 173/184.
- **38 animated record tickets**: precisely 8 paid and 30 non-paid original zero-grade records, for a visible sample-exclusion explanation.
- **Optional audience prediction**: ask whether the paid group still leads after zero scores are removed; the answer is revealed with the research result.
- **Histogram explorer**: two 21-bin charts (G3 from 0 to 20) recalculate from the selected records with accessible bin labels. See exactly how the grade-zero bar disappears.
- **Projector composition**: presentation mode reduces decorative title spacing to prioritize the data story.
- **Reveal-on-click comparison**: the filtered mean gap stays hidden until the sample changes.
- **Student spotlights**: tap any of the 12 illustrated students to inspect one actual grade record and its inclusion status. The illustrated characters are not photographs.
- **Motion-aware exclusion sequence**: fades selected zero-grade spotlight figures and explains all 38 excluded records (8 paid; 30 not paid).
- **Zero-rate comparison**: visualises 4.4% vs 14.0% on a clearly stated 0–20% bar scale.
- **What-if explorer**: samples the real records in a fixed, shuffled order; counts, means and pass rates recompute while statistical inference is hidden.
- **Motion control**: Pause motion on desktop; system reduced-motion preferences are always respected.

### Presenter focus and safety
- Primary demonstration uses the two original paper-defined samples; use the exploratory count sliders only to illustrate how different selections affect descriptive statistics.
- During full-screen presentation the hidden histogram and full record gallery are optional. The 38 tickets, group means and formula proof are in the main scene.
- Never describe a significance test as measuring causal impact. The classroom groups were observational.
- The optional prediction controls are deliberately collapsed by default to avoid distractions.
- If animation feels distracting, select **Pause motion** (desktop) or use system Reduce Motion. No external libraries or downloaded animations are needed.

### Controls
- **Next scene:** Arrow Right or Space (when focus is not on another control)
- **Previous scene:** Arrow Left
- **Reset:** R
- **Presentation mode:** F
- **Presenter notes:** on-screen button
- **Reduced motion:** follows system accessibility preference


## Research Evidence Lab — optional deep dive

Open the live page and click **Explore the full paper**. The lab is deliberately collapsed until needed, so the main 395 → 357 demonstration stays simple.

The four published-paper demonstrations are:

1. **Confidence intervals:** compare the full-sample 95% interval (+0.053 to +1.821, p = 0.038) with the positive-grade interval (−0.857 to +0.484, p = 0.585). The latter includes zero.
2. **Prior grades scatterplot:** the exact 357 positive-grade records appear as points. Switch between G1 and G2. Pearson r is about **0.89** for G1 and **0.97** for G2. Visual jitter is only for overlapping point readability; all calculations use original grades.
3. **School-support comparison:** the original mean difference is **−2.21** marks (9.62 vs 11.83, yes minus no). In the paper's multiple regression the adjusted school-support coefficient is **−0.047** marks (p = 0.835). This is evidence about adjustment, not causal harm or benefit.
4. **Chi-square comparisons:** among positive-grade records, pass rates are **130/173 (75.1%)** vs **135/184 (73.4%)**, p ≈ 0.70. Among all records, zero rates are **8/181 (4.4%)** vs **30/214 (14.0%)**, p ≈ 0.001. These are different outcomes.

The Evidence Lab also contains an analysis-trail diagram (raw 395 → positive 357 → tests → cautious interpretation) and five click-to-open viva explanations: zero-grade interpretation, Welch's test, p-values, R², and why observational associations cannot establish causality.

**Accuracy safeguard:** Source data from \`data/student_mat_raw_with_id.csv\` in the accompanying research repository was verified against all 395 G3 values already used in this HTML. Extra G1, G2 and covariate values were embedded only after checking row order and group membership. Published tests remain fixed when the separate illustrative sample-size sliders move.

**Presentation route:** main classroom 395 → filter 357 → sum / denominator proof → optional Evidence Lab. On a short call, show just the CI chart or the G1/G2 scatterplot as the extra third demonstration.


## One-screen presentation stage (recommended for the teacher)

Press **⛶ Present** or **F** to open a dedicated, compact full-screen story instead of a long scrolling page. This works best on a laptop/projector at 16:9.

- **Stage 1:** all original records (181 paid; 214 no paid). Mean G3 10.92 vs 9.99; published Welch p = 0.038 and 95% CI [+0.05, +1.82].
- **Stage 2:** exclude the 38 recorded zero final grades (8 paid; 30 no paid), leaving 173 vs 184. Sums of G3 remain 1,977 and 2,137; means move to 11.43 vs 11.61; paid-minus-no-paid gap becomes −0.19, Welch p = 0.585 and 95% CI [−0.86, +0.48]. Cohen's d ≈ −0.06. Non-significance is not proof of equality.
- **Stage 3 (optional):** slide the headcounts of a fixed shuffled selection of the original positive-grade records. Descriptive averages update; published inferential tests are not misrepresented as new results.
- **Interactive students:** 12 representative illustrated figures correspond to actual selected source records, not 395 separate large characters. Click one to inspect its recorded G3 mark and inclusion status. The 395-icon record gallery remains on the detailed page.
- **Controls:** **Next**, **Previous**, **Restart**, **Exit stage**, **Pause motion**; arrow-right/arrow-left navigate, R resets, F toggles stage, Escape exits fullscreen/stage. The mobile view remains scrollable when the scene cannot fit.

The separate detailed page and four-module Research Evidence Lab remain available after exiting the stage.

### Professor-proof research cautions
- This is an observational dataset from two Portuguese secondary schools; **no causal effect can be concluded** from group differences.
- The dataset does not confirm why the 38 zero final grades were recorded. The main paper treats them as potentially unrecorded final assessments, but the sensitivity analysis with zeros included is essential.
- The positive-grade sample is **selected on the outcome**, which can introduce selection bias; the two samples answer slightly different descriptive questions.
- Published p-values refer only to the full published sample or the 357-record positive-grade sample, **not** manual What-if selections.
- A large p-value is **not** the probability that the null hypothesis is true; a statistically significant result is not necessarily educationally meaningful.
- The raw school-support gap (−2.21) and adjusted regression coefficient (−0.047) are different quantities; the chart uses a stated common scale and does not imply causal effects.
- Pause/reduced-motion controls limit potentially distracting movement, while the core statistical values remain legible without animation.

## Dataset and authors
Dataset: Student Performance mathematics records from Portuguese secondary schools, made available via Kaggle/UCI. Original source: Cortez & Silva (2008). Presentation team: Kshitij Taluja, Sahaja D., Devansh Chhabria, Aliston Laiju.

For the paper, data, workbook and notebook, see [the full research repository](https://github.com/kshitij7737/learning-comparison-paid-classes).
