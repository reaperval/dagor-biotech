import { useLanguage } from '../i18n/LanguageContext.jsx';
import Reveal from './Reveal.jsx';

function UsageTable({ rows }) {
  const { ui } = useLanguage().content;

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>{ui.method}</th>
            <th>{ui.dosage}</th>
            <th>{ui.effect}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([method, dosage, effect]) => (
            <tr key={method}>
              <td>{method}</td>
              <td>{dosage}</td>
              <td>{effect}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ProductBlock({ product, index }) {
  const { ui } = useLanguage().content;
  const { name, description, benefits, usageRows, usageList } = product;
  const side = index % 2 === 0 ? 'left' : 'right';

  return (
    <Reveal from={side} className="product">
      <h3 className="product__name">{name}</h3>
      <p>{description}</p>
      <div className="product__columns">
        {benefits && (
          <div>
            <h4>{ui.benefits}</h4>
            <ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        )}
        {usageList && (
          <div>
            <h4>{ui.usage}</h4>
            <ul>{usageList.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        )}
      </div>
      {usageRows && (
        <>
          <h4>{ui.usage}</h4>
          <UsageTable rows={usageRows} />
        </>
      )}
    </Reveal>
  );
}
