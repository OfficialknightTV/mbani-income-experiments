async (page) => {
  const url = page.url();
  const results = [];
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    for (const spacing of [false, true]) {
      await page.goto(url);
      await page.locator('#fix').setChecked(spacing);
      await page.getByRole('button', { name: 'Start here' }).focus();
      await page.keyboard.press('Tab');

      const observation = await page.evaluate(() => {
        const target = document.querySelector('.target');
        const button = target.getBoundingClientRect();
        const footer = document.querySelector('.banner').getBoundingClientRect();
        const center = document.elementFromPoint(button.left + button.width / 2, button.top + button.height / 2);
        return {
          focused: document.activeElement === target,
          entirelyBehindFooter: button.top >= footer.top && button.bottom <= footer.bottom,
          entirelyAboveFooter: button.bottom <= footer.top,
          centerHitsTarget: target.contains(center),
          scrollTop: document.querySelector('.scrollport').scrollTop,
        };
      });
      results.push({ width, spacing, ...observation });
      if (!observation.focused || (spacing
        ? !observation.entirelyAboveFooter || !observation.centerHitsTarget
        : !observation.entirelyBehindFooter || observation.centerHitsTarget)) {
        throw new Error(JSON.stringify(results));
      }
    }
  }
  return results;
}
