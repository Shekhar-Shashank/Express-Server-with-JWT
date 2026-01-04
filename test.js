app.get('/data', (req, res) => {
  const data = [];
  for (let i = 0; i < 1000000; i++) {
    data.push({ id: i });
  }
  res.send(data);
});


// Refactor the following code using 
// async/await and proper error handling.

getUser(id, async (err, user) => {
  await getOrders(user.id, async (err, orders) => {
    if(err) {
        await res.send("Error Occured !")
    }
    res.send({ user, orders });
  });
});