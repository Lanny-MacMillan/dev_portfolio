import { css } from 'styled-components';

// Centered section title with a cyan line on each side that fades out
// toward the edges. Use on a flex heading whose only child is its text.
export const sectionRule = css`
  width: 100%;
  max-width: 1300px;
  gap: 36px;

  &::before,
  &::after {
    content: '';
    flex: 1;
    max-width: 420px;
    height: 2px;
  }

  &::before {
    background: linear-gradient(270deg, rgba(79, 236, 236, 0.7), transparent);
  }

  &::after {
    background: linear-gradient(90deg, rgba(79, 236, 236, 0.7), transparent);
  }

  @media only screen and (max-width: 768px) {
    gap: 16px;
  }
`;
