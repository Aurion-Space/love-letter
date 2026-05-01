import Icon from './Icons';

function DatePicker({ value, onChange, minDate, placeholder = 'Pick a date' }) {
  const today = new Date().toISOString().split('T')[0];
  const min = minDate || today;

  const handleClear = () => onChange('');

  return (
    <div>
      <label htmlFor="scheduled-date-picker" className="field-label">
        Open date
      </label>
      <div className="relative">
        <input
          id="scheduled-date-picker"
          type="date"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          min={min}
          className="text-input pr-11"
          placeholder={placeholder}
        />
        {value ? (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted transition hover:bg-ink/5 hover:text-ink"
            aria-label="Clear date"
          >
            <span aria-hidden="true">x</span>
          </button>
        ) : (
          <Icon name="calendar" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        )}
      </div>
    </div>
  );
}

export default DatePicker;
