
// 🗂 src/utils/storage.js
export const getBills = () => JSON.parse(localStorage.getItem('bills') || '[]');
export const saveBill = (bill) => {
  const bills = getBills();
  bills.push(bill);
  localStorage.setItem('bills', JSON.stringify(bills));
};
export const generateBillID = () => {
  const date = new Date();
  const datePart = `${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${date
    .getDate()
    .toString()
    .padStart(2, '0')}`;
  const count = getBills().length + 1;
  return `MED-${datePart}-${count.toString().padStart(4, '0')}`;
};

