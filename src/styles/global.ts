import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  *{
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    border: none;
    list-style: none;
    text-decoration: none;
  }

  button{
    cursor: pointer;
  }

  dialog{
    display: unset;
    position: unset;
  }

  .Toastify__toast {
    border-radius: 10px;
  }

  @media (max-width: 480px) {
    .Toastify__toast-container {
      width: calc(100vw - 24px);
      left: 12px;
      right: 12px;
      padding: 0;
    }
  }
`;
