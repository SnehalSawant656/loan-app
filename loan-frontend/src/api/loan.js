// APPLY LOAN (POST)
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


// GET LOANS (GET)
export const getLoans = async (userId) => {
  const res = await fetch(`http://localhost:5000/api/loans/${userId}`);

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message);
  }

  return data;
};