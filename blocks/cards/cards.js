import { createOptimizedPicture } from '../../scripts/aem.js';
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

function decorateStructuredCard(fields, card) {
  const [imageField, contentField, linkField] = fields;
  imageField.classList.add('cards-card-image');
  contentField.classList.add('cards-card-body');
  const eyebrow = findGroupedField(contentField, 'eyebrow', 0);
  const title = findGroupedField(contentField, 'title', 1);
  const description = findGroupedField(contentField, 'description', 2);
  replaceTextField(eyebrow, 'p', 'cards-card-eyebrow');
  replaceTextField(title, 'h3', 'cards-card-title');
  description?.classList.add('cards-card-description');
  const link = linkField.querySelector('a[href]');
  if (link) {
    link.classList.add('cards-card-link');
    moveInstrumentation(linkField, link);
    contentField.append(link);
  } else {
    contentField.append(linkField);
  }

  card.append(imageField, contentField);
}

export default function decorate(block) {
  /* change to ul, li */
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);
    const fields = [...row.children];
    if (fields.length === 3) {
      decorateStructuredCard(fields, li);
    } else {
      fields.forEach((field) => {
        if (field.children.length === 1 && field.querySelector('picture')) {
          field.classList.add('cards-card-image');
        } else {
          field.classList.add('cards-card-body');
        }
        li.append(field);
      });
    }
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });
  block.replaceChildren(ul);
}
