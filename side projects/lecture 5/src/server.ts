const Koa = require('koa');
const serve = require('koa-static');
const path = require('path');

const app = new Koa();

// Serve static files from the dist directory
app.use(serve(path.join(__dirname, '../dist')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
