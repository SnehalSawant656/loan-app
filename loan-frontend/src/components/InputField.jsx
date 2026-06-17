function InputField({ label, type, name, value, onChange, error }) {
  return (
    <div className="input-group">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className={error ? "input error-input" : "input"}
      />
      {error && <span className="error">{error}</span>}
    </div>
  );
}

export default InputField;
