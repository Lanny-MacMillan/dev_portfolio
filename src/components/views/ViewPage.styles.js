import styled from 'styled-components';

export const Container = styled.div`
  min-height: 100vh;
  max-height: auto;
  /* background: linear-gradient(#c4cbca, #1f2c5b); */
  background: linear-gradient(#141c3a, #0a0f1e);
  color: white;
  display: flex;
  /* justify-content: center;
  align-items: center; */
  flex-direction: column;
  overflow: auto;
  @media only screen and (min-width: 320px) and (max-width: 600px) {
    /* min-height: 110vh; */
  }

  @media only screen and (min-width: 601px) and (max-width: 992px) {
  }

  @media only screen and (min-width: 1193px) and (max-width: 3500px) {
    justify-content: center;
    align-items: center;
  }
`;

export const InnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  /* grows past the screen when a long description needs the room */
  min-height: 98vh;
  padding-bottom: 2em;
  margin: 0 6em 0 6em;
  letter-spacing: 1px;
  font-weight: 800;
  font-family: 'DM Sans', sans-serif;
  max-width: 1500px;
  /* max-width: 1270px; */

  h1 {
    margin: 0;
    font-size: 3em;
  }
  h2 {
    color: #4fecec;
  }
  p {
    font-size: 1.2emm;
  }
  h3 {
    width: 60vw;
    letter-spacing: 1px;
  }
  @media only screen and (min-width: 320px) and (max-width: 600px) {
    margin: 0 1em 0 1em;
    h1 {
      margin: 0;
      font-size: 2em;
    }
    p {
      font-size: 0.8emm;
    }
  }

  @media only screen and (min-width: 601px) and (max-width: 992px) {
  }

  @media only screen and (min-width: 1500px) {
    height: auto;
  }
`;

export const Image = styled.img`
  // this image container is 1270 x 425px  on laptop
  display: block;
  /* max-width: 95%; */
  width: auto;
  z-index: 10;
  height: 50vh;
  /* transition: all 0.4s ease-in-out; */
  overflow: hidden;
  object-fit: cover;
  /* object-fit: contain; */
  border: 3px solid white;
  @media only screen and (min-width: 320px) and (max-width: 600px) {
    /* object-fit: contain; */
  }
`;
export const Header = styled.h1`
  margin: 0;
  font-size: 2em;
`;

export const SubHeader = styled.h2`
  color: #4fecec;
  @media only screen and (min-width: 320px) and (max-width: 600px) {
    font-size: 1em;
  }
`;

export const Link = styled.a`
  font-size: 1em;
  font-family: 'DM Sans', sans-serif;
  font-weight: 800;
  color: #4fecec;
  background: none !important;
  border: none;
  padding: 0 !important;
  text-decoration: none;
  cursor: pointer;
`;

export const LinkList = styled.div`
  display: grid;
  grid-template-columns: max-content max-content;
  align-items: baseline;
  gap: 12px 22px;
  font-size: 1.05em;

  @media only screen and (max-width: 1000px) {
    margin-top: 1.4em;
  }
`;

export const LinkLabel = styled.span`
  font-family: 'DM Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 0.7em;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.55);
  text-align: right;

  @media only screen and (max-width: 600px) {
    text-align: left;
  }
`;

export const LinkAction = styled.a`
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 800;
  color: #4fecec;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 3px solid #53ddec;
    outline-offset: 3px;
    border-radius: 4px;
  }
`;

export const LinkArrow = styled.span`
  font-weight: 800;
  transition: transform 0.15s ease;

  ${LinkAction}:hover & {
    transform: translate(2px, -2px);
  }
`;

export const DescriptionLink = styled.a`
  color: inherit;
  text-decoration: underline dotted #4fecec;
  text-underline-offset: 4px;
  transition: color 0.15s ease;

  &:hover {
    color: #4fecec;
    text-decoration-style: solid;
  }

  &:focus-visible {
    outline: 3px solid #53ddec;
    outline-offset: 3px;
    border-radius: 4px;
  }
`;

export const StatusText = styled.span`
  font-family: 'DM Sans', sans-serif;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.6);
`;

export const LowerDiv = styled.div`
  display: flex;
  flex-direction: row;
  margin: 2em 0 0 0;
  /* a fixed height let long descriptions spill up over the images */
  min-height: 15vh;
  width: 100%;
  align-items: center;
  @media only screen and (min-width: 320px) and (max-width: 1000px) {
    flex-direction: column;
    margin: 1em 0 0 0;
  }

  @media only screen and (min-width: 601px) and (max-width: 992px) {
  }

  @media only screen and (min-width: 1193px) and (max-width: 3500px) {
    justify-content: center;
    align-items: center;
  }
`;

export const BlueSpan = styled.span`
  color: #4fecec;
`;

export const WhiteSpan = styled.span`
  color: #ffffff;
`;

export const PackageList = styled.ul`
  list-style: none;
  margin: 1.2em 0 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9em 2.5em;
  font-size: 0.85em;
  @media only screen and (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const PackageItem = styled.li`
  display: flex;
  flex-direction: column;
  gap: 0.2em;
  padding-left: 1em;
  border-left: 2px solid #4fecec;
`;

export const PackageInfo = styled.span`
  font-weight: 500;
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.4;
`;

export const LeftDiv = styled.div`
  display: flex;
  width: auto;
  font-size: 1.2em;
  @media only screen and (min-width: 320px) and (max-width: 600px) {
    font-size: 1em;
  }
  @media only screen and (min-width: 601px) and (max-width: 800px) {
    font-size: 1em;
  }
`;

export const RightDiv = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  align-items: end;
  @media only screen and (min-width: 320px) and (max-width: 600px) {
    align-items: flex-start;
  }
`;

export const ShowImageContainer = styled.div`
  display: flex;
  height: 50vh;
  width: auto;
  border: 3px solid white;
  @media only screen and (min-width: 320px) and (max-width: 750px) {
    height: auto;
  }
`;

export const ShowImageColumn = styled.div`
  display: flex;
  flex-direction: column;
  height: 50vh;
  width: 30%;
  @media only screen and (min-width: 320px) and (max-width: 750px) {
    display: none;
  }
  /* border: 2px solid orange; */
`;

export const ShowImage = styled.img`
  overflow: hidden;
  object-fit: cover;
  display: flex;
  flex-direction: row;
  width: 70%;
  /* object-fit: contain; */
  @media only screen and (min-width: 320px) and (max-width: 750px) {
    width: 100%;
    aspect-ratio: 2 / 1;

    /* object-fit: contain; */
  }
`;

export const GamePlayImage = styled.img`
  width: auto;
  display: flex;
  height: 100%;
  overflow: hidden;
  object-fit: cover;
  /* object-fit: contain; */
  border-left: 3px solid white;
`;

export const GamePlayImageTwo = styled.img`
  width: auto;
  height: 100%;
  overflow: hidden;
  object-fit: cover;
  /* object-fit: contain; */
  border-left: 3px solid white;
  border-top: 3px solid white;
`;
