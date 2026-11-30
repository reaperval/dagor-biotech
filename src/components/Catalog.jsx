import { useLanguage } from '../i18n/LanguageContext.jsx';
import CategorySection from './CategorySection.jsx';

export default function Catalog() {
  const { content } = useLanguage();
  let productIndex = 0;

  return (
    <>
      {content.categories.map((category) => {
        const startIndex = productIndex;
        productIndex += category.products.length;
        return <CategorySection key={category.id} category={category} startIndex={startIndex} />;
      })}
    </>
  );
}
