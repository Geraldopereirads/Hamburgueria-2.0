import { useContext, useEffect, useRef, useState } from 'react';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';
import ProductCard from './ProductCard';
import { CartContext } from '../../providers/CartContext/CartContext';
import {
  StyledCarouselControls,
  StyledProductCarousel,
  StyledProductList,
} from './style';

const MAX_VISIBLE_INDICATORS = 5;

const ProductList = () => {
  const { cart, search, searchCartList } = useContext(CartContext);
  const productListRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const productCount = searchCartList.length;
  const indicatorCount = Math.min(productCount, MAX_VISIBLE_INDICATORS);
  const firstIndicator = Math.min(
    Math.max(activeIndex - Math.floor(indicatorCount / 2), 0),
    productCount - indicatorCount
  );
  const indicators = Array.from(
    { length: indicatorCount },
    (_, index) => firstIndicator + index
  );

  const updateActiveIndex = () => {
    const list = productListRef.current;

    if (!list) {
      return;
    }

    const slides = Array.from(list.querySelectorAll('li'));

    if (slides.length === 0) {
      setActiveIndex(0);
      return;
    }

    const listCenter =
      list.getBoundingClientRect().left + list.clientWidth / 2;
    const nextIndex = slides.reduce(
      (closestIndex, slide, index) => {
        const slideCenter =
          slide.getBoundingClientRect().left + slide.clientWidth / 2;
        const distance = Math.abs(slideCenter - listCenter);
        return distance < closestIndex.distance
          ? { index, distance }
          : closestIndex;
      },
      { index: 0, distance: Number.POSITIVE_INFINITY }
    ).index;

    setActiveIndex((currentIndex) =>
      currentIndex === nextIndex ? currentIndex : nextIndex
    );
  };

  const goToSlide = (index: number) => {
    const list = productListRef.current;
    const slide = list?.querySelectorAll('li')[index];

    if (!list || !slide) {
      return;
    }

    const scrollPosition =
      list.scrollLeft +
      slide.getBoundingClientRect().left -
      list.getBoundingClientRect().left;

    list.scrollTo({ left: scrollPosition, behavior: 'smooth' });
  };

  useEffect(() => {
    setActiveIndex(0);
    productListRef.current?.scrollTo({ left: 0 });
  }, [cart.length, search]);

  return (
    <StyledProductCarousel>
      <StyledProductList ref={productListRef} onScroll={updateActiveIndex}>
        <ProductCard />
      </StyledProductList>
      {productCount > 1 && (
        <StyledCarouselControls
          role='group'
          aria-label='Navegação do carrossel de produtos'
        >
          <button
            type='button'
            aria-label='Produto anterior'
            disabled={activeIndex === 0}
            onClick={() => goToSlide(activeIndex - 1)}
          >
            <MdChevronLeft size={24} aria-hidden='true' />
          </button>
          <div className='indicators'>
            {indicators.map((index) => (
              <button
                key={index}
                type='button'
                className={index === activeIndex ? 'active' : ''}
                aria-label={`Ir para o produto ${index + 1}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
          <button
            type='button'
            aria-label='Próximo produto'
            disabled={activeIndex === productCount - 1}
            onClick={() => goToSlide(activeIndex + 1)}
          >
            <MdChevronRight size={24} aria-hidden='true' />
          </button>
        </StyledCarouselControls>
      )}
    </StyledProductCarousel>
  );
};

export default ProductList;
