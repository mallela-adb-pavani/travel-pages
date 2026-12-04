import { moveInstrumentation } from '../../scripts/scripts.js';

function findGroupedField(group, property, index) {
  const selector = `[data-aue-prop="content_${property}"]`;
  return group.querySelector(selector) || group.children[index] || null;
}

function replaceTextField(source, tagName, className) {
  if (!source) return null;
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = source.textContent.trim();
  moveInstrumentation(source, element);
  source.replaceWith(element);
  return element;
}

function decorateCta(field, secondary = false) {
  if (!field) return null;
  const link = field.querySelector('a[href]');
  if (!link) return field.textContent.trim() ? field : null;

  link.classList.add('button', secondary ? 'secondary' : 'primary');
  moveInstrumentation(field, link);
  return link;
}

export default function decorate(block) {
  const row = block.firstElementChild;
  if (!row) return;

  const fields = [...row.children];
  if (fields.length < 3) return;
  const [imageField, contentField, primaryCtaField, secondaryCtaField] = fields;
  const hasGroupedContent = contentField.querySelector('[data-aue-prop="content_title"]')
    || contentField.children.length >= 2;
  if (!hasGroupedContent) return;

  const picture = imageField.querySelector('picture');
  if (!picture) return;
  moveInstrumentation(imageField, picture);

  contentField.classList.add('hero-content');
  const eyebrow = findGroupedField(contentField, 'eyebrow', 0);
  const title = findGroupedField(contentField, 'title', 1);
  const description = findGroupedField(contentField, 'description', 2);
  replaceTextField(eyebrow, 'p', 'hero-eyebrow');
  replaceTextField(title, 'h1', 'hero-title');
  if (description) description.classList.add('hero-description');

  const actions = document.createElement('div');
  actions.className = 'hero-actions';
  const primaryCta = decorateCta(primaryCtaField);
  const secondaryCta = decorateCta(secondaryCtaField, true);
  if (primaryCta) actions.append(primaryCta);
  if (secondaryCta) actions.append(secondaryCta);
  if (actions.childElementCount) contentField.append(actions);

  block.replaceChildren(picture, contentField);
}
