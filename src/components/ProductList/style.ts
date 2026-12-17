import styled from 'styled-components';

export const StyledProductCarousel = styled.div`
  width: 100%;
`;

export const StyledProductList = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px 50px;

  @media (max-width: 1150px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 890px) {
    gap: 30px;
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 550px) {
    display: flex;
    gap: 16px;
    overflow-x: auto;
    overflow-y: hidden;
    padding-bottom: 10px;
    padding-right: 10px;
    margin-right: -10px;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;

    &::-webkit-scrollbar {
      display: none;
    }

    li {
      min-width: 300px;
      scroll-snap-align: start;
    }
  }

  @media (max-width: 375px) {
    li {
      min-width: 260px;
    }
  }
`;

export const StyledCarouselControls = styled.div`
  display: none;

  @media (max-width: 550px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: min(100%, 300px);
    min-height: 56px;
    margin: 18px auto 0;
    padding: 6px 10px;
    border: 1px solid ${({ theme }) => theme.colors.gray100};
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.gray0};
    box-shadow: 0 4px 12px rgba(51, 51, 51, 0.08);

    > button {
      display: flex;
      flex: 0 0 42px;
      align-items: center;
      justify-content: center;
      width: 42px;
      height: 42px;
      border: 1px solid ${({ theme }) => theme.colors.gray150};
      border-radius: 50%;
      background: ${({ theme }) => theme.colors.white};
      color: ${({ theme }) => theme.colors.gray600};
      transition:
        background-color 180ms ease,
        border-color 180ms ease,
        color 180ms ease,
        opacity 180ms ease;

      &:hover:not(:disabled) {
        background: rgba(39, 174, 96, 0.08);
        border-color: ${({ theme }) => theme.colors.primary};
        color: ${({ theme }) => theme.colors.primary};
      }

      &:focus-visible {
        outline: 2px solid ${({ theme }) => theme.colors.primary};
        outline-offset: 2px;
      }

      &:disabled {
        cursor: default;
        opacity: 0.4;
      }
    }

    .indicators {
      display: flex;
      flex: 1;
      align-items: center;
      justify-content: center;
      gap: 8px;
      overflow: hidden;

      button {
        flex: 0 0 8px;
        width: 8px;
        height: 8px;
        padding: 0;
        border-radius: 999px;
        background: ${({ theme }) => theme.colors.gray150};
        transition:
          width 180ms ease,
          background-color 180ms ease;

        &.active {
          flex-basis: 22px;
          width: 22px;
          background: ${({ theme }) => theme.colors.primary};
        }

        &:focus-visible {
          outline: 2px solid ${({ theme }) => theme.colors.primary};
          outline-offset: 3px;
        }
      }
    }
  }
`;
