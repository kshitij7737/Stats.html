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

## Dataset and authors
Dataset: Student Performance mathematics records from Portuguese secondary schools, made available via Kaggle/UCI. Original source: Cortez & Silva (2008). Presentation team: Kshitij Taluja, Sahaja D., Devansh Chhabria, Aliston Laiju.

For the paper, data, workbook and notebook, see [the full research repository](https://github.com/kshitij7737/learning-comparison-paid-classes).
