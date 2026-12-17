import styled from 'styled-components';

export const StyledShopPage = styled.div`
  main {
    padding: 20px 0;
  }

  .cartFeedback {
    min-height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 12px;
    color: ${({ theme }) => theme.colors.primary};
    visibility: hidden;
    opacity: 0;
    transform: translateY(-4px);
    transition:
      opacity 180ms ease,
      transform 180ms ease,
      visibility 180ms ease;

    &.visible {
      visibility: visible;
      opacity: 1;
      transform: translateY(0);
    }

    span {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      max-width: 100%;
      padding: 9px 16px;
      border: 1px solid rgba(39, 174, 96, 0.2);
      border-radius: 999px;
      background: rgba(39, 174, 96, 0.08);
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.3;

      svg {
        flex: 0 0 auto;
      }
    }

    @media (max-width: 480px) {
      min-height: 52px;
      margin-bottom: 8px;

      span {
        gap: 6px;
        padding: 8px 12px;
        border-radius: 12px;
        font-size: 0.8125rem;
      }
    }
  }
`;
