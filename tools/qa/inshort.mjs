// Estudiar > Teoría: cada tema de gramática muestra el bloque "In short" con 3 puntos.
// Los temas de Writing y no-point-worth (que tiene sus propios "Step 1-3") no lo llevan.
export default async (page) => {
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.click('#tab-study');
  const names = await page.locator('#topicsBox button').allInnerTexts();
  const res = [];
  for (let i = 0; i < names.length; i++) {
    await page.click('#tab-study');
    await page.locator('#topicsBox button').nth(i).click();
    const n = await page.locator('#topicBody .inshort li').count();
    res.push(`${n} | ${names[i].slice(0, 40)}`);
  }
  return { withInShort: res.filter(r => r.startsWith('3 ')).length, res, errs };
};
