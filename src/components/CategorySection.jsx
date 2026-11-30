import ProductBlock from './ProductBlock.jsx';

export default function CategorySection({ category, startIndex }) {
  const { id, title, intro, highlights = [], products } = category;

  return (
    <section id={id} className="category container">
      <h2 className="section-title">{title}</h2>
      {intro && <p className="category__intro">{intro}</p>}
      {highlights.length > 0 && (
        <div className="highlights">
          {highlights.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}
      {products.map((product, index) => (
        <ProductBlock key={product.name} product={product} index={startIndex + index} />
      ))}
    </section>
  );
}
