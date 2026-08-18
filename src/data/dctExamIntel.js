// OCR H573/03 Developments in Christian Thought — exam intelligence.
// Sources: real past papers (Oct 2021, Jun 2022, Jun 2023, Jun 2024 + SAM),
// the three published examiner reports, the mark schemes and the specification.

// Every real past question, verbatim.
export const DCT_PAST_QUESTIONS = [
  { text: "Critically assess Augustine's teaching that original sin is the reason why humans lack free will.", source: 'Oct 2021', topic: 'Christian Thought' },
  { text: 'Assess the view that Christians should obey moral commands from the Bible and nowhere else.', source: 'Oct 2021', topic: 'Christian Thought' },
  { text: "'All religions lead to salvation.' Discuss.", source: 'Oct 2021', topic: 'Christian Thought' },
  { text: "To what extent is a 'preferential option for the poor' fair?", source: 'Oct 2021', topic: 'Christian Thought' },
  { text: "'True knowledge of God is revealed in the person of Jesus Christ.' Discuss.", source: 'Jun 2022', topic: 'Christian Thought' },
  { text: "Assess the view that Rosemary Radford Ruether's theology offers a satisfactory solution to the issue of God and sexism in Christian thought.", source: 'Jun 2022', topic: 'Christian Thought' },
  { text: "'Jesus was only a teacher of wisdom.' Discuss.", source: 'Jun 2022', topic: 'Christian Thought' },
  { text: "Evaluate Bonhoeffer's views on a Christian's duty to the State.", source: 'Jun 2022', topic: 'Christian Thought' },
  { text: "Assess Augustine's claim that only God's grace can overcome human sin.", source: 'Jun 2023', topic: 'Christian Thought' },
  { text: "'Anonymous Christians can also receive salvation.' Discuss.", source: 'Jun 2023', topic: 'Christian Thought' },
  { text: "'Christians must challenge secular views of gender roles.' Discuss.", source: 'Jun 2023', topic: 'Christian Thought' },
  { text: "Critically assess Marx's teaching on alienation and exploitation.", source: 'Jun 2023', topic: 'Christian Thought' },
  { text: "Critically assess liberation theology's engagement with social issues.", source: 'Jun 2024', topic: 'Christian Thought' },
  { text: "'Christian communities have successfully responded to the challenge of encounters with other faiths.' Discuss.", source: 'Jun 2024', topic: 'Christian Thought' },
  { text: 'Assess the claim that love (agape) is sufficient as the only source of Christian ethics.', source: 'Jun 2024', topic: 'Christian Thought' },
  { text: 'Critically discuss different Christian interpretations of what heaven is like.', source: 'Jun 2024', topic: 'Christian Thought' },
  { text: "'Secularists who say Christianity is a source of unhappiness are wrong.' Discuss.", source: 'Sample paper', topic: 'Christian Thought' },
  { text: "'Christianity is not the only means to salvation.' Discuss.", source: 'Sample paper', topic: 'Christian Thought' },
  { text: 'Assess whether Christianity and feminism are compatible.', source: 'Sample paper', topic: 'Christian Thought' },
  { text: "'Hell is an idea not a place.' Discuss.", source: 'Sample paper', topic: 'Christian Thought' },
];

// High-probability practice questions built from the specification's
// "issues for analysis and evaluation" bullets — the pool real questions
// are drawn from. Weighted towards topics not asked since 2022 (or never).
export const DCT_PREDICTED_QUESTIONS = [
  { text: "'Christianity should play no part in public life.' Discuss.", source: 'Spec bullet — Secularism (never yet asked)', topic: 'Christian Thought' },
  { text: 'Assess the view that secularisation is an opportunity for Christianity to develop new ways of thinking and acting.', source: 'Spec bullet — Secularism (never yet asked)', topic: 'Christian Thought' },
  { text: "'God can be known through reason alone.' Discuss.", source: 'Spec bullet — Knowledge of God (last asked 2022)', topic: 'Christian Thought' },
  { text: 'Assess the view that the Fall has completely removed all natural human knowledge of God.', source: 'Spec bullet — Knowledge of God (last asked 2022)', topic: 'Christian Thought' },
  { text: "'Jesus was more than a political liberator.' Discuss.", source: 'Spec bullet — Person of Jesus (last asked 2022)', topic: 'Christian Thought' },
  { text: 'To what extent did Jesus think he was divine?', source: 'Spec bullet — Person of Jesus (last asked 2022)', topic: 'Christian Thought' },
  { text: 'Critically assess Bonhoeffer’s teaching on civil disobedience.', source: 'Spec bullet — Bonhoeffer (last asked 2022)', topic: 'Christian Thought' },
  { text: "'Bonhoeffer's theology has no relevance today.' Discuss.", source: 'Spec bullet — Bonhoeffer (last asked 2022)', topic: 'Christian Thought' },
  { text: "'A loving God would not ultimately deny any human being salvation.' Discuss.", source: 'Spec bullet — Pluralism (banker topic)', topic: 'Christian Thought' },
  { text: 'Assess the view that a male saviour cannot save women.', source: 'Spec bullet — Gender & theology (banker topic)', topic: 'Christian Thought' },
  { text: "'Christianity tackles social issues more effectively than Marxism.' Discuss.", source: 'Spec bullet — Liberation theology (banker topic)', topic: 'Christian Thought' },
  { text: "Critically assess Augustine's view that human nature is pessimistic.", source: 'Spec bullet — Augustine', topic: 'Christian Thought' },
];

// Distilled from the OCR examiner reports (2021–2024). Injected into AI
// coaching and marking prompts so feedback applies real examiner standards.
export const DCT_EXAMINER_GUIDANCE = `H573/03 EXAMINER INTELLIGENCE — apply these real OCR examiner-report standards when giving feedback:

1. AO2-DRIVEN STRUCTURE. 24 of 40 marks are evaluation. Examiners' own advice: "begin each paragraph with a clear argument and do not introduce AO1 material until the second sentence of a paragraph. Introductions should be argument-based" (state a thesis), not background like "this has been debated for hundreds of years". Penalise content-dump paragraphs followed by a sentence starting "However".
2. ANSWER THE PRECISE QUESTION. Whole essays are set on sub-bullets (e.g. grace specifically, not Augustine generally; knowledge of God THROUGH JESUS, not natural-vs-revealed). Check the limiting words: "Ruether" is not Daly; gender "roles" is not gender identity; "other faiths" is not atheists ("essays predominantly on Dawkins did not answer the question"). Flag any drift from the exact wording.
3. NO SCHOLAR-DUMPING. "It is a misconception that naming lots of scholars automatically gains higher marks." Unnamed "scholarly views" argued well can reach Level 6. One scholar's quote is not the final word. Starting a point with the view rather than the name keeps the essay AO2-driven.
4. NO FORCED SYNOPTIC LINKS. Also a named misconception. Tenuous cross-topic detours (Plato in a heaven essay, feminism in a liberation essay) waste time for no credit. Cross-paper material only when it directly serves the question, and briefly.
5. BIBLE: REFER, DON'T NARRATE. Name the parable/passage and make the point in one line. Watch for factual howlers (examiners reported: Jesus parting the Red Sea, Jesus as the Good Samaritan's victim, Jesus' "reincarnation").
6. THINK LIKE A CHRISTIAN THEOLOGIAN. Examiners penalise dismissing Christians as "abusive, anti-woman, anti-progress or incompatible with twenty-first century society". Even rejected positions must be presented as theologically serious. Reward showing the RANGE of views within Christianity. Also: don't assume all secular views are progressive and beyond criticism.
7. SELECTION BEATS COVERAGE on broad questions — "less is sometimes more". For words like "successfully", reward defining the success criterion in the introduction.
8. A brief, well-judged concrete example lifts AO2 (Bonhoeffer applied to a modern crisis; Rana Plaza for exploitation; a real inter-faith initiative; "new earth" theology for heaven).
9. PRECISION ON COMMONLY-BOTCHED CONCEPTS: grace is UNMERITED (don't just repeat the question's wording); cheap vs costly grace are two human responses to ONE grace, not two types God gives; "religionless Christianity" is not just anti-institutional; anonymous Christians = Rahner reconciling God's universal love with "no salvation outside the Church"; exclusivism/inclusivism/pluralism are positions, NOT denominations, and a three-equal-paragraphs tour of them that ignores the question is a known failure mode; Ruether reforms from WITHIN (Sophia/wisdom principle), Daly's case is deeply spiritual, not just activist; alienation = dehumanised, exploitation = treated as a means to an end — define both; preferential option for the poor is mainstream Catholic teaching, not the whole of liberation theology (orthopraxis before orthodoxy); Bernard Williams should be used to compare views of heaven, not to dismiss heaven outright.`;

// The real OCR H573 levels of response (40 marks: AO1 16, AO2 24).
export const OCR_H573_LEVELS = `OCR H573 LEVELS OF RESPONSE (40 marks: AO1 16 + AO2 24):

AO1 (16 marks — knowledge and understanding):
- Level 6 (14–16): "fully comprehends the demands of, and focusses on, the question throughout; excellent selection of relevant material which is skilfully used; accurate and highly detailed knowledge demonstrating deep understanding through a complex and nuanced approach; thorough, accurate and precise use of technical terms; extensive range of scholarly views, academic approaches and/or sources of wisdom and authority."
- Level 5 (11–13): accurate and detailed knowledge showing VERY GOOD understanding through breadth or depth.
- Level 4 (8–10): mostly accurate knowledge showing GOOD understanding, reasonable depth or breadth.
- Level 3 (5–7): mostly accurate, satisfactory understanding, limited depth/breadth.

AO2 (24 marks — analysis and evaluation):
- Level 6 (21–24): "excellent, clear and SUCCESSFUL argument; confident and insightful critical analysis and detailed evaluation; views skilfully and clearly stated, coherently developed and justified; answers the question set PRECISELY THROUGHOUT."
- Level 5 (17–20): clear argument which is MOSTLY successful; successful and clear analysis and evaluation.
- Level 4 (13–16): argument GENERALLY successful and clear; generally successful analysis.
- Level 3 (9–12): some successful argument; partially successful analysis.

The Level 4→5→6 discriminator is whether the ARGUMENT holds and stays precisely on the question, not how much is known. The examiner report states top-level AO2 "does not need to lead to extra AO1 content". Unnamed scholarly views argued well can reach Level 6.

Per-essay grade guide (approximate, from real boundaries): A* 32+, A 28–31, B 24–27, C 20–23.`;
