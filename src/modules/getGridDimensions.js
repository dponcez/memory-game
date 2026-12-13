export function getGridDemensions(cardCount){
  const columns = Math.ceil(Math.sqrt(cardCount));
  let adjustedColumns = columns;

  while(cardCount % adjustedColumns !== 0){
    adjustedColumns++;
  }

  const rows = cardCount / adjustedColumns;
  return { columns: adjustedColumns, rows }
}