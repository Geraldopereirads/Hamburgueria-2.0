import { useContext } from 'react';
import { MdCheckCircle } from 'react-icons/md';
import { StyledShopPage } from './style';
import CartModal from '../../components/CartModal';
import Header from '../../components/Header';
import ProductList from '../../components/ProductList';
import { StyledContainer } from '../../styles/grid';
import { CartContext } from '../../providers/CartContext/CartContext';
import { UserContext } from '../../providers/UserContext/UserContext';

const ShopPage = () => {
  const { openModal, cartFeedback } = useContext(CartContext);
  const { loading } = useContext(UserContext);

  return (
    <StyledShopPage>
      {openModal ? <CartModal /> : null}
      <Header />
      <main>
        <StyledContainer containerWidth={1300}>
          {!openModal && (
            <div
              className={`cartFeedback ${cartFeedback ? 'visible' : ''}`}
              role='status'
              aria-live='polite'
              aria-atomic='true'
            >
              {cartFeedback && (
                <span>
                  <MdCheckCircle size={20} aria-hidden='true' />
                  {cartFeedback}
                </span>
              )}
            </div>
          )}
          {loading ? <p>Carregando...</p> : <ProductList />}
        </StyledContainer>
      </main>
    </StyledShopPage>
  );
};

export default ShopPage;
