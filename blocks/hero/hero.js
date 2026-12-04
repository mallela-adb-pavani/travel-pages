import { moveInstrumentation } from '../../scripts/scripts.js';

function findField(group, property) {
  const selector = `[data-aue-prop="${property}"]`;
  return group.matches(selector) ? group : group.querySelector(selector);
}

function getLink(field) {
  if (!field) return null;
  return field.matches('a[href]') ? field : field.querySelector('a[href]');
}

export default function decorate(block) {
  const row = block.firstElementChild;
  if (!row) return;

  const cells = [...row.children];
  const imageCell = cells.find((cell) => cell.querySelector('picture'));
  const picture = imageCell?.querySelector('picture');
  if (picture) {
    moveInstrumentation(imageCell, picture);
    block.prepend(picture);
    imageCell.remove();
  }

  row.classList.add('hero-content');
  const contentCell = cells.find((cell) => cell.querySelector('[data-aue-prop="content_eyebrow"]'))
    || row.lastElementChild;
  if (!contentCell) return;
  const introCell = cells.find((cell) => cell !== imageCell && cell !== contentCell);
  introCell?.classList.add('hero-intro');
  contentCell.classList.add('hero-details');

  const paragraphs = [...contentCell.querySelectorAll('p')];
  const eyebrow = findField(contentCell, 'content_eyebrow') || paragraphs[0];
  const description = findField(contentCell, 'content_description') || paragraphs[1];
  eyebrow?.classList.add('hero-eyebrow');
  description?.classList.add('hero-description');

  const ctaProperties = ['content_primaryCta', 'content_secondaryCta'];
  const ctaFields = ctaProperties.map((property) => findField(contentCell, property));
  const fallbackLinks = [...contentCell.querySelectorAll('a[href]')]
    .filter((link) => !description?.contains(link));
  const actions = document.createElement('div');
  actions.className = 'hero-actions';

  ctaFields.forEach((field, index) => {
    const link = getLink(field) || fallbackLinks[index];
    if (!link) return;
    if (field && field !== link) moveInstrumentation(field, link);
    link.classList.add('button');
    if (index === 1) link.classList.add('secondary');
    actions.append(link);
    if (field && field !== link) field.remove();
  });

  if (actions.childElementCount) contentCell.append(actions);
}
