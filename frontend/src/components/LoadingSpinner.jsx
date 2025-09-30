import styled, { keyframes } from "styled-components";

const spin = keyframes`
  from { transform: rotate(0); }
  to { transform: rotate(360deg); }
`;

const Spinner = styled.div`
  border: 4px solid #f3f3f3;
  border-top: 4px solid #f39c12;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  animation: ${spin} 1s linear infinite;
  margin: 2rem auto;
`;

export default function LoadingSpinner() {
  return <Spinner />;
}
