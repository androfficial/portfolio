import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { roles } from '../src/data/experience.ts';
import { education, findContact, languages, profile } from '../src/data/profile.ts';

const portfolio = 'https://androfficial.github.io/portfolio/';
const github = findContact('github').href;
const links = [findContact('linkedin').href, github, portfolio];
const output = new URL(`../public/${profile.cv}`, import.meta.url);
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
);

try {
  const page = await browser.newPage();
  await page.goto(new URL('../brand/resume.html', import.meta.url).href);
  await page.locator('body').evaluate(
    async (body, { profile, links, github, roles, education, languages }) => {
      const doc = body.ownerDocument;
      doc.title = profile.metaTitle;
      body.querySelector('h1').textContent = profile.name;
      body.querySelector('.role').textContent = profile.role;
      body.querySelector('.location').textContent = `${profile.city}, ${profile.country}`;
      body.querySelector('.years').textContent = `${profile.years} years`;

      for (const href of links) {
        const link = doc.createElement('a');
        link.href = href;
        link.textContent = href.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');
        body.querySelector('address').append(link);
      }

      const template = body.querySelector('#position');
      for (const article of body.querySelectorAll('[data-project]')) {
        const { company, title, period } = roles.find((role) =>
          role.projects.some((project) => project.name === article.dataset.project),
        );
        const position = template.content.cloneNode(true);
        position.querySelector('strong').textContent = company;
        position.querySelector('h3 span').textContent = title;
        position.querySelector('.period').textContent = `${period.from} to ${period.to}`;
        article.prepend(position);
      }

      for (const link of body.querySelectorAll('[data-repo]')) {
        link.href = `${github}/${link.dataset.repo}`;
      }
      body.querySelector('.school').textContent = education.school;
      body.querySelector('.degrees').textContent = education.degrees
        .map(({ degree, period }) => `${degree} (${period.to})`)
        .join(' · ');
      for (const { name, level } of languages) {
        const language = doc.createElement('p');
        language.textContent = `${name} · ${level}`;
        body.querySelector('.languages').append(language);
      }

      await doc.fonts.ready;
      if ([...doc.fonts].some((font) => font.status !== 'loaded')) throw new Error('Resume fonts failed to load');
      if (body.getBoundingClientRect().height > (297 * 96) / 25.4) throw new Error('Resume exceeds one A4 page');
    },
    { profile, links, github, roles, education, languages },
  );

  await page.pdf({ path: fileURLToPath(output), preferCSSPageSize: true, printBackground: true, tagged: true });
  console.log(`Rendered public/${profile.cv}`);
} finally {
  await browser.close();
}
