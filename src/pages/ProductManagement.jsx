import { useSelector, useDispatch } from 'react-redux';
import { deleteProduct } from '../redux/slices/productSlice';

const ProductManagement = () => {
  const { products } = useSelector(state => state.products);
  const dispatch = useDispatch();

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Products</h1>

      <div className="bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden p-6">
        {products.map(product => (
          <div key={product.id} className="flex justify-between items-center border-b border-slate-700 py-4">
            <div>
              <p>{product.name}</p>
              <p className="text-sm text-slate-400">{product.category}</p>
            </div>

            <button
              onClick={() => dispatch(deleteProduct(product.id))}
              className="text-red-500"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductManagement;
