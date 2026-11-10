async (page) => {
  const base = new URL('/', page.url());
  const leadUrl = new URL('lead', base).href;
  const destination = new URL('leads', base).href;
  const before = await (await page.request.get(destination)).json();

  await page.goto(base.href);
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    if (!(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth))) {
      throw new Error(`Unexpected horizontal overflow at ${width}px`);
    }
    const columnCount = await page.locator('main').evaluate(main =>
      getComputedStyle(main).gridTemplateColumns.split(' ').length);
    if (columnCount !== (width > 720 ? 2 : 1)) {
      throw new Error(`Unexpected form layout at ${width}px`);
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.keyboard.press('Tab');
  const email = page.getByLabel('Email');
  if (!(await email.evaluate(input => input === document.activeElement))) {
    throw new Error('The email field was not reachable with Tab');
  }

  const fields = {
    email: 'casey@example.test',
    service: 'Landing page',
    message: 'Please check the mobile layout.',
  };
  await email.fill(fields.email);
  await page.getByLabel('Service').fill(fields.service);
  await page.getByLabel('Message').fill(fields.message);
  const [receipt] = await Promise.all([
    page.waitForResponse(response => response.url() === leadUrl),
    page.getByRole('button', { name: 'Send test lead' }).click(),
  ]);
  if (receipt.status() !== 201) throw new Error('The valid lead should return HTTP 201');
  const { id } = await receipt.json();

  const invalid = await page.request.post(leadUrl, { form: { ...fields, email: 'invalid' } });
  if (invalid.status() !== 422) throw new Error('The invalid email should return HTTP 422');
  const unsupported = await page.request.post(leadUrl, { data: fields });
  if (unsupported.status() !== 415) throw new Error('A JSON body should return HTTP 415');
  const oversized = await page.request.post(leadUrl, { form: { ...fields, message: 'x'.repeat(21_000) } });
  if (oversized.status() !== 413) throw new Error('An oversized form should return HTTP 413');

  const after = await (await page.request.get(destination)).json();
  const stored = after.find(lead => lead.id === id);
  if (after.length !== before.length + 1 || !stored ||
      stored.email !== fields.email || stored.service !== fields.service || stored.message !== fields.message) {
    throw new Error('The destination should contain exactly one new row matching the submitted fields');
  }

  return 'PASS: four viewport layouts, keyboard reachability, HTTP 201, exact destination row, HTTP 422, HTTP 415 and HTTP 413 rejection';
}
