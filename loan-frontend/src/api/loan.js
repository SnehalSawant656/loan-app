const applyLoan = async (formData) => {
  const res = await fetch("http://localhost:5000/api/loans", {
    method: "POST",
    body: formData
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message);
  }

  return result;
};

export default applyLoan;