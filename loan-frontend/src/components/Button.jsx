function Button({ text, type = "button", onClick }) {
  return (
    <button
      className="primary-button"
      type={type}
      onClick={onClick}  // optional, safe
    >
      {text}
    </button>
  );
}

export default Button;
