import { useState } from 'react';
import Button from '../../components/ui/Button';
import NumberField from '../../components/ui/NumberField';
import SearchField from '../../components/ui/SearchField';
import SelectField from '../../components/ui/SelectField';
import { emptyFilters } from './sensorFilters';

export default function CatalogFilters({ query, onSearch, brands, onApply }) {
  const [draft, setDraft] = useState(emptyFilters);
  const [error, setError] = useState('');

  function changeFilter(field) {
    return event => {
      const { value } = event.target;
      setDraft(previous => ({ ...previous, [field]: value }));
      setError('');
    };
  }

  function applyFilters(event) {
    event.preventDefault();
    const { minPrice, maxPrice } = draft;
    if (minPrice !== '' && maxPrice !== '' && Number(minPrice) > Number(maxPrice)) {
      setError('Minimum price must be less than or equal to maximum price.');
      return;
    }
    onApply({ ...draft });
  }

  function resetFilters() {
    setDraft(emptyFilters);
    setError('');
    onSearch('');
    onApply({ ...emptyFilters });
  }

  return (
    <form className="controls" aria-label="Catalog controls" onSubmit={applyFilters}>
      <SearchField
        label="Search sensors"
        placeholder="Name, brand or description"
        value={query}
        onChange={event => onSearch(event.target.value)}
      />
      <SelectField
        label="Brand"
        emptyLabel="All brands"
        options={brands}
        value={draft.brand}
        onChange={changeFilter('brand')}
      />
      <NumberField
        label="Min. price ($)"
        value={draft.minPrice}
        onChange={changeFilter('minPrice')}
      />
      <NumberField
        label="Max. price ($)"
        value={draft.maxPrice}
        onChange={changeFilter('maxPrice')}
      />
      <SelectField
        label="Min. rating"
        emptyLabel="Any rating"
        options={['3', '4', '4.5', '5']}
        value={draft.minRating}
        onChange={changeFilter('minRating')}
      />
      <div className="filter-actions">
        <Button type="submit">Apply filters</Button>
        <Button className="text-button" onClick={resetFilters}>
          Reset
        </Button>
      </div>
      {error && (
        <p className="filter-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
