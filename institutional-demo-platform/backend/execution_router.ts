export function routeOrder(order, venues) {
  let best = venues[0];
  for (let v of venues)
    if (order.type === "buy" ? v.price < best.price : v.price > best.price) best = v;
  return { venue: best.name, fillPrice: best.price, latencyMs: 40 + Math.round(Math.random() * 20)};
}
